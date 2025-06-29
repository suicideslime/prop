import React, { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, MessageSquare, AlertCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { formatDistanceToNow } from 'date-fns';

export interface PropertyReviewsProps {
  propertyId: string;
  onAddReview?: () => void;
}

interface Review {
  id: string;
  user_id: string;
  property_id: string;
  rating: number;
  comment: string;
  created_at: string;
  user_name?: string;
  user_avatar?: string;
}

const PropertyReviews: React.FC<PropertyReviewsProps> = ({ propertyId, onAddReview }) => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAddingReview, setIsAddingReview] = useState(false);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [averageRating, setAverageRating] = useState<number | null>(null);
  const { user } = useAuth();
  const { toast } = useToast();
  const [hasReviewed, setHasReviewed] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, [propertyId]);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      // TODO: Implement backend integration to fetch reviews
      setReviews([]);
      setHasReviewed(false);
      setAverageRating(null);
    } catch (err) {
      console.error('Error fetching reviews:', err);
      setError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitReview = async () => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to leave a review",
        variant: "destructive",
      });
      return;
    }
    if (newReview.comment.trim().length < 10) {
      toast({
        title: "Review Too Short",
        description: "Please provide a more detailed review (at least 10 characters)",
        variant: "destructive",
      });
      return;
    }
    try {
      setIsSubmitting(true);
      // TODO: Implement backend integration to submit review
      toast({
        title: "Review Submitted",
        description: "Thank you for your feedback!",
      });
      setNewReview({ rating: 5, comment: '' });
      setIsAddingReview(false);
      fetchReviews();
      if (onAddReview) {
        onAddReview();
      }
    } catch (err) {
      console.error('Error submitting review:', err);
      toast({
        title: "Error",
        description: "Failed to submit your review. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating: number) => {
    return Array(5).fill(0).map((_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
      />
    ));
  };

  const renderRatingInput = () => {
    return (
      <div className="flex items-center space-x-1 mb-4">
        {Array(5).fill(0).map((_, i) => (
          <Star 
            key={i}
            className={`h-5 w-5 cursor-pointer ${i < newReview.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
            onClick={() => setNewReview({ ...newReview, rating: i + 1 })}
          />
        ))}
        <span className="ml-2 text-sm text-gray-600">
          {newReview.rating} star{newReview.rating !== 1 ? 's' : ''}
        </span>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold flex items-center">
          <MessageSquare className="h-5 w-5 mr-2" />
          Reviews
          {reviews.length > 0 && (
            <span className="ml-2 text-sm font-normal text-gray-500">
              ({reviews.length})
            </span>
          )}
        </h3>
        
        {averageRating !== null && (
          <div className="flex items-center">
            <div className="flex mr-2">
              {renderStars(Math.round(averageRating))}
            </div>
            <span className="font-medium">{averageRating.toFixed(1)}</span>
          </div>
        )}
      </div>
      
      {user && !hasReviewed && (
        <Dialog open={isAddingReview} onOpenChange={setIsAddingReview}>
          <DialogTrigger asChild>
            <Button variant="outline" className="mb-4">
              Write a Review
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Write a Review</DialogTitle>
              <DialogDescription>
                Share your experience with this property
              </DialogDescription>
            </DialogHeader>
            
            {renderRatingInput()}
            
            <Textarea
              placeholder="Tell others what you think about this property..."
              value={newReview.comment}
              onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
              className="min-h-[100px]"
            />
            
            <DialogFooter>
              <Button 
                variant="outline" 
                onClick={() => setIsAddingReview(false)}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button 
                onClick={handleSubmitReview}
                disabled={isSubmitting || newReview.comment.trim().length < 10}
              >
                {isSubmitting ? 'Submitting...' : 'Submit Review'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
      
      {hasReviewed && (
        <Alert className="bg-green-50 border-green-200 mb-4">
          <AlertCircle className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800">Thank you for your review!</AlertTitle>
          <AlertDescription className="text-green-700">
            You've already submitted a review for this property.
          </AlertDescription>
        </Alert>
      )}
      
      {error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      
      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div key={i} className="bg-gray-100 animate-pulse h-24 rounded-md"></div>
          ))}
        </div>
      ) : reviews.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-20" />
          <p>No reviews yet. Be the first to leave a review!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="border-b pb-4">
              <div className="flex items-start">
                <Avatar className="h-10 w-10 mr-3">
                  <AvatarImage src={review.user_avatar || ''} alt={review.user_name} />
                  <AvatarFallback>
                    {review.user_name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium">{review.user_name}</h4>
                    <span className="text-xs text-gray-500">
                      {formatDistanceToNow(new Date(review.created_at), { addSuffix: true })}
                    </span>
                  </div>
                  <div className="flex my-1">
                    {renderStars(review.rating)}
                  </div>
                  <p className="text-gray-700 mt-1">{review.comment}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PropertyReviews;
