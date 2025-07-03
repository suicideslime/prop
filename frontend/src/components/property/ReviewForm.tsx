
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { addReview, updateReview, getUserReviewForProperty, PropertyReview } from "@/utils/reviewUtils";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";

const reviewSchema = z.object({
  rating: z.number().min(1, "Please select a rating").max(5),
  comment: z.string().optional(),
  stay_date: z.date().optional()
});

type ReviewFormValues = z.infer<typeof reviewSchema>;

interface ReviewFormProps {
  propertyId: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess: () => void;
  existingReview?: PropertyReview;
}

const ReviewForm = ({
  propertyId,
  open,
  onOpenChange,
  onSuccess,
  existingReview,
}: ReviewFormProps) => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ratingHover, setRatingHover] = useState(0);
  const { toast } = useToast();
  
  const form = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewSchema),
    defaultValues: {
      rating: existingReview?.rating || 0,
      comment: existingReview?.comment || "",
      stay_date: existingReview?.stay_date ? new Date(existingReview.stay_date) : undefined
    }
  });
  
  // Load the user's existing review if they have one
  useEffect(() => {
    const loadUserReview = async () => {
      if (!existingReview) {
        const userReview = await getUserReviewForProperty(propertyId);
        if (userReview) {
          form.reset({
            rating: userReview.rating,
            comment: userReview.comment || "",
            stay_date: userReview.stay_date ? new Date(userReview.stay_date) : undefined
          });
        }
      }
    };
    
    if (open) {
      loadUserReview();
    }
  }, [open, propertyId, form, existingReview]);
  
  // Rating descriptions to help users
  const getRatingDescription = (rating: number): string => {
    switch (rating) {
      case 1: return "Poor";
      case 2: return "Fair";
      case 3: return "Average";
      case 4: return "Good";
      case 5: return "Excellent";
      default: return "";
    }
  };
  
  // Stars component for rating selection
  const RatingStars = ({ value, onChange }: { value: number; onChange: (value: number) => void }) => {    
    return (
      <div className="flex flex-col space-y-2">
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map(star => (
            <Star
              key={star}
              className={`h-8 w-8 cursor-pointer transition-all ${
                (ratingHover || value) >= star
                  ? "fill-yellow-400 text-yellow-400 scale-110"
                  : "text-gray-300"
              }`}
              onMouseEnter={() => setRatingHover(star)}
              onMouseLeave={() => setRatingHover(0)}
              onClick={() => onChange(star)}
            />
          ))}
        </div>
        {(ratingHover || value) > 0 && (
          <p className="text-sm font-medium">
            {getRatingDescription(ratingHover || value)}
          </p>
        )}
      </div>
    );
  };
  
  // Reset form when component mounts or existingReview changes
  useEffect(() => {
    if (existingReview) {
      form.reset({
        rating: existingReview.rating,
        comment: existingReview.comment || "",
        stay_date: existingReview.stay_date ? new Date(existingReview.stay_date) : undefined
      });
    } else {
      form.reset({
        rating: 0,
        comment: "",
        stay_date: undefined
      });
    }
  }, [existingReview, form]);
  
  const onSubmit = async (values: ReviewFormValues) => {
    try {
      setIsSubmitting(true);
      
      const reviewData = {
        property_id: propertyId,
        rating: values.rating,
        comment: values.comment,
        stay_date: values.stay_date ? format(values.stay_date, 'yyyy-MM-dd') : undefined
      };
      
      let success = false;
      
      if (existingReview) {
        // Update existing review
        success = await updateReview(existingReview.id, {
          rating: values.rating,
          comment: values.comment,
          stay_date: values.stay_date ? format(values.stay_date, 'yyyy-MM-dd') : undefined
        });
      } else {
        // Add new review
        const result = await addReview(reviewData);
        success = !!result;
      }
      
      if (success) {
        toast({
          title: existingReview ? "Review updated" : "Review added",
          description: existingReview 
            ? "Your review has been updated successfully" 
            : "Thank you for your review!",
          variant: "default",
        });
        
        onOpenChange(false);
        onSuccess();
      } else {
        toast({
          title: "Error",
          description: existingReview 
            ? "Failed to update review" 
            : "Failed to add review",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error submitting review:", error);
      toast({
        title: "Error",
        description: "An unexpected error occurred",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>
            {existingReview ? "Edit your review" : "Write a review"}
          </DialogTitle>
          <DialogDescription>
            Share your experience with this property to help other guests
          </DialogDescription>
        </DialogHeader>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="rating"
              render={({ field }) => (
                <FormItem className="space-y-1">
                  <FormLabel>Rating</FormLabel>
                  <FormControl>
                    <RatingStars 
                      value={field.value} 
                      onChange={field.onChange} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="comment"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Review</FormLabel>
                  <FormDescription>
                    Share details of your experience at this property
                  </FormDescription>
                  <FormControl>
                    <Textarea 
                      placeholder="What did you like or dislike? How was the location? Would you recommend it to others?" 
                      className="resize-none min-h-[150px]"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="stay_date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>When did you stay? (Optional)</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-full pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
                          ) : (
                            <span>Pick a date</span>
                          )}
                          <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                        </Button>
                      </FormControl>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={(date) => date > new Date()}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
              >
                Cancel
              </Button>
              <Button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-propitious-primary hover:bg-propitious-primary/90"
              >
                {isSubmitting ? "Submitting..." : existingReview ? "Update Review" : "Submit Review"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
};

export default ReviewForm;
