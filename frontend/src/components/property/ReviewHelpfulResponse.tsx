
import { useState } from 'react';
import { ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { markReviewHelpful } from '@/utils/reviewUtils';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';

interface ReviewHelpfulResponseProps {
  reviewId: string;
  initialHelpfulCount: number;
}

const ReviewHelpfulResponse = ({ 
  reviewId, 
  initialHelpfulCount = 0 
}: ReviewHelpfulResponseProps) => {
  const [helpfulCount, setHelpfulCount] = useState(initialHelpfulCount);
  const [hasMarkedHelpful, setHasMarkedHelpful] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  
  const handleMarkHelpful = async () => {
    if (hasMarkedHelpful || isProcessing || !user) return;
    
    if (!user) {
      toast({
        title: "Authentication required",
        description: "Please log in to mark reviews as helpful",
        variant: "default",
      });
      return;
    }
    
    setIsProcessing(true);
    
    try {
      const success = await markReviewHelpful(reviewId);
      
      if (success) {
        setHelpfulCount(prevCount => prevCount + 1);
        setHasMarkedHelpful(true);
        
        toast({
          title: "Thank you for your feedback",
          description: "You marked this review as helpful",
          variant: "default",
        });
      }
    } catch (error) {
      console.error('Error marking review as helpful:', error);
      toast({
        title: "Error",
        description: "Could not mark review as helpful",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };
  
  return (
    <div className="mt-2">
      <Button
        variant="outline"
        size="sm"
        className={`text-sm flex items-center gap-1 ${
          hasMarkedHelpful ? 'bg-gray-50 text-propitious-primary' : ''
        }`}
        onClick={handleMarkHelpful}
        disabled={hasMarkedHelpful || isProcessing || !user}
      >
        <ThumbsUp className="h-3 w-3" />
        <span>
          {hasMarkedHelpful ? 'Marked helpful' : 'This was helpful'} 
          {helpfulCount > 0 && ` (${helpfulCount})`}
        </span>
      </Button>
      
      {helpfulCount > 1 && (
        <p className="text-xs text-gray-500 mt-1">
          {helpfulCount} people found this review helpful
        </p>
      )}
    </div>
  );
};

export default ReviewHelpfulResponse;
