
import { useState, useEffect } from "react";
import { format } from "date-fns";
import { Star, ExternalLink, Edit, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from "@/components/ui/card";
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle,
  DialogFooter,
  DialogDescription
} from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { useToast } from "@/hooks/use-toast";
import { getUserReviews, deleteReview, PropertyReview } from "@/utils/reviewUtils";
import ReviewForm from "../../../frontend/src/components/property/ReviewForm";

interface UserReviewsProps {
  userId?: string;
}

const UserReviews = ({ userId }: UserReviewsProps) => {
  const [reviews, setReviews] = useState<(PropertyReview & { properties?: any })[]>([]);
  const [loading, setLoading] = useState(true);
  const [editReviewDialogOpen, setEditReviewDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState<PropertyReview | null>(null);
  const { toast } = useToast();
  
  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      const userReviews = await getUserReviews();
      setReviews(userReviews);
      setLoading(false);
    };
    
    fetchReviews();
  }, [userId]);
  
  const handleEditReview = (review: PropertyReview) => {
    setSelectedReview(review);
    setEditReviewDialogOpen(true);
  };
  
  const handleDeleteReview = async () => {
    if (!selectedReview) return;
    
    const success = await deleteReview(selectedReview.id);
    
    if (success) {
      setReviews(reviews.filter(review => review.id !== selectedReview.id));
      toast({
        title: "Review deleted",
        description: "Your review has been successfully deleted",
        variant: "default",
      });
    } else {
      toast({
        title: "Error",
        description: "Failed to delete review",
        variant: "destructive",
      });
    }
    
    setDeleteDialogOpen(false);
    setSelectedReview(null);
  };
  
  const confirmDeleteReview = (review: PropertyReview) => {
    setSelectedReview(review);
    setDeleteDialogOpen(true);
  };
  
  const handleReviewSuccess = () => {
    // Refresh the reviews
    setEditReviewDialogOpen(false);
    
    const fetchReviews = async () => {
      const userReviews = await getUserReviews();
      setReviews(userReviews);
    };
    
    fetchReviews();
  };
  
  if (loading) {
    return (
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <Skeleton className="h-8 w-32" />
          <Skeleton className="h-8 w-24" />
        </div>
        {[1, 2, 3].map(i => (
          <Card key={i}>
            <CardHeader>
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-1/2" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-16 w-full" />
            </CardContent>
            <CardFooter>
              <Skeleton className="h-8 w-20" />
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold">My Reviews</h2>
      </div>
      
      {reviews.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-600">You haven't written any reviews yet.</p>
        </div>
      ) : (
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map(review => (
            <Card key={review.id} className="overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="line-clamp-1">
                  {review.properties?.title || "Property"}
                </CardTitle>
                <CardDescription>
                  <div className="flex justify-between items-center">
                    <div>
                      {review.properties?.location || "Unknown location"}
                    </div>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </CardDescription>
              </CardHeader>
              
              <CardContent>
                {review.comment ? (
                  <p className="text-gray-700 line-clamp-4">{review.comment}</p>
                ) : (
                  <p className="text-gray-500 italic">No comment provided</p>
                )}
                
                <div className="flex justify-between items-center mt-3 text-sm text-gray-500">
                  <span>Posted: {format(new Date(review.created_at), 'MMM d, yyyy')}</span>
                  {review.stay_date && (
                    <span>Stayed: {format(new Date(review.stay_date), 'MMM yyyy')}</span>
                  )}
                </div>
              </CardContent>
              
              <CardFooter className="border-t pt-3">
                <div className="flex justify-between items-center w-full">
                  <Link 
                    to={`/property/${review.property_id}`}
                    className="text-sm text-propitious-primary flex items-center"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" /> View Property
                  </Link>
                  
                  <div className="flex space-x-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => handleEditReview(review)}
                      className="text-sm"
                    >
                      <Edit className="h-3 w-3 mr-1" /> Edit
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => confirmDeleteReview(review)}
                      className="text-sm text-red-500 border-red-200 hover:bg-red-50"
                    >
                      <Trash2 className="h-3 w-3 mr-1" /> Delete
                    </Button>
                  </div>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      
      {/* Edit Review Dialog */}
      {selectedReview && (
        <ReviewForm
          propertyId={selectedReview.property_id}
          open={editReviewDialogOpen}
          onOpenChange={setEditReviewDialogOpen}
          onSuccess={handleReviewSuccess}
          existingReview={selectedReview}
        />
      )}
      
      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Review</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this review? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleDeleteReview}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserReviews;
