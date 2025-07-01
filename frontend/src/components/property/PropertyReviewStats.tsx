import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { getReviewStats, ReviewStats } from '@/utils/reviewUtils';

interface PropertyReviewStatsProps {
  propertyId: string;
}

const PropertyReviewStats = ({ propertyId }: PropertyReviewStatsProps) => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState<ReviewStats>({
    averageRating: 0,
    totalReviews: 0,
    ratingDistribution: {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0
    }
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const reviewStats = await getReviewStats(propertyId);
        setStats(reviewStats);
      } catch (error) {
        console.error("Error fetching review stats:", error);
        // Keep default stats on error
      } finally {
        setLoading(false);
      }
    };

    if (propertyId) {
      fetchStats();
    }
  }, [propertyId]);

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-6 bg-gray-200 rounded w-1/4"></div>
        <div className="h-24 bg-gray-200 rounded"></div>
      </div>
    );
  }

  if (!stats || stats.totalReviews === 0) {
    return (
      <div className="text-center py-4">
        <p className="text-gray-500">No reviews yet</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-gray-50 rounded-lg">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium">Rating Breakdown</h3>
        <div className="flex items-center">
          <Star className="h-5 w-5 fill-yellow-400 text-yellow-400 mr-1" />
          <span className="font-medium">{Number(stats.averageRating).toFixed(1)}</span>
          <span className="text-gray-500 text-sm ml-1">({stats.totalReviews} reviews)</span>
        </div>
      </div>

      <div className="space-y-3">
        {[5, 4, 3, 2, 1].map(rating => {
          const count = stats.ratingDistribution[rating as 1|2|3|4|5] || 0;
          const percentage = stats.totalReviews > 0
            ? (count / stats.totalReviews) * 100
            : 0;

          return (
            <div key={rating} className="flex items-center gap-2">
              <div className="flex items-center w-16">
                <span>{rating}</span>
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400 ml-1" />
              </div>
              <Progress value={percentage} className="h-2 flex-1" />
              <div className="w-16 text-sm text-right">
                {count} ({Math.round(percentage)}%)
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default PropertyReviewStats;
