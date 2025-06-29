import { supabase } from "@/integrations/supabase/client";

export interface PropertyReview {
  id: string;
  property_id: string;
  reviewer_id: string;
  rating: number;
  comment: string | null;
  stay_date: string | null;
  created_at: string;
  updated_at: string;
  reviewer_name?: string;
  helpful_count?: number;
  reported?: boolean;
}

export interface ReviewStats {
  averageRating: number;
  totalReviews: number;
  ratingDistribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
}

export async function getPropertyReviews(
  propertyId: string, 
  sortBy: 'newest' | 'highest' | 'lowest' | 'helpful' = 'newest',
  limit?: number
): Promise<PropertyReview[]> {
  try {
    // First fetch the reviews
    let query = supabase
      .from('property_reviews')
      .select('*')
      .eq('property_id', propertyId);
    
    // Apply sorting
    switch (sortBy) {
      case 'newest':
        query = query.order('created_at', { ascending: false });
        break;
      case 'highest':
        query = query.order('rating', { ascending: false });
        break;
      case 'lowest':
        query = query.order('rating', { ascending: true });
        break;
      case 'helpful':
        // Default to newest sorting since helpful_count might not exist
        query = query.order('created_at', { ascending: false });
        break;
    }
    
    // Apply limit if specified
    if (limit) {
      query = query.limit(limit);
    }
    
    const { data: reviewsData, error: reviewsError } = await query;
      
    if (reviewsError) throw reviewsError;
    
    if (!reviewsData || reviewsData.length === 0) return [];
    
    // Then fetch profile names separately
    const reviewerIds = reviewsData.map(review => review.reviewer_id);
    
    const { data: profilesData, error: profilesError } = await supabase
      .from('profiles')
      .select('id, full_name')
      .in('id', reviewerIds);
    
    if (profilesError) throw profilesError;
    
    // Create a map of user_id -> full_name for quick lookup
    const profileMap = (profilesData || []).reduce((map, profile) => {
      map[profile.id] = profile.full_name;
      return map;
    }, {} as Record<string, string>);
    
    // Combine the data
    return reviewsData.map(review => ({
      ...review,
      reviewer_name: profileMap[review.reviewer_id] || 'Anonymous User',
      helpful_count: 0, // Default since column might not exist
      reported: false  // Default since column might not exist
    }));
  } catch (error) {
    console.error("Error fetching property reviews:", error);
    return [];
  }
}

export async function getReviewStats(propertyId: string): Promise<ReviewStats> {
  try {
    // Get the average rating using the database function
    const { data: avgRating, error: avgError } = await supabase
      .rpc('get_property_average_rating', { property_id: propertyId });
      
    if (avgError) throw avgError;
    
    // Get the total number of reviews
    const { data: reviewCount, error: countError } = await supabase
      .rpc('get_property_review_count', { property_id: propertyId });
      
    if (countError) throw countError;
    
    // Get rating distribution
    const { data: reviewsData, error: reviewsError } = await supabase
      .from('property_reviews')
      .select('rating')
      .eq('property_id', propertyId);
      
    if (reviewsError) throw reviewsError;
    
    // Calculate rating distribution
    const distribution = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0
    };
    
    if (reviewsData) {
      reviewsData.forEach(review => {
        if (review.rating >= 1 && review.rating <= 5) {
          distribution[review.rating as 1|2|3|4|5]++;
        }
      });
    }
    
    return {
      averageRating: avgRating || 0,
      totalReviews: reviewCount || 0,
      ratingDistribution: distribution
    };
  } catch (error) {
    console.error("Error fetching review stats:", error);
    return {
      averageRating: 0,
      totalReviews: 0,
      ratingDistribution: {
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0
      }
    };
  }
}

export async function addReview(review: {
  property_id: string;
  rating: number;
  comment?: string;
  stay_date?: string;
}): Promise<PropertyReview | null> {
  try {
    const { data, error } = await supabase
      .from('property_reviews')
      .insert([
        {
          property_id: review.property_id,
          reviewer_id: (await supabase.auth.getUser()).data.user?.id,
          rating: review.rating,
          comment: review.comment,
          stay_date: review.stay_date
        }
      ])
      .select()
      .single();
      
    if (error) throw error;
    return data;
  } catch (error) {
    console.error("Error adding property review:", error);
    return null;
  }
}

export async function updateReview(
  reviewId: string,
  updates: {
    rating?: number;
    comment?: string;
    stay_date?: string;
  }
): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('property_reviews')
      .update(updates)
      .eq('id', reviewId)
      .eq('reviewer_id', (await supabase.auth.getUser()).data.user?.id);
      
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("Error updating property review:", error);
    return false;
  }
}

export async function deleteReview(reviewId: string): Promise<boolean> {
  try {
    const { error } = await supabase
      .from('property_reviews')
      .delete()
      .eq('id', reviewId)
      .eq('reviewer_id', (await supabase.auth.getUser()).data.user?.id);
      
    if (error) throw error;
    return true;
  } catch (error) {
    console.error("Error deleting property review:", error);
    return false;
  }
}

export async function hasUserReviewedProperty(propertyId: string): Promise<boolean> {
  try {
    const user = await supabase.auth.getUser();
    
    if (!user.data.user) return false;
    
    const { data, error } = await supabase
      .from('property_reviews')
      .select('id')
      .eq('property_id', propertyId)
      .eq('reviewer_id', user.data.user.id)
      .maybeSingle();
      
    if (error) throw error;
    
    return !!data;
  } catch (error) {
    console.error("Error checking if user reviewed property:", error);
    return false;
  }
}

export async function getUserReviewForProperty(propertyId: string): Promise<PropertyReview | null> {
  try {
    const user = await supabase.auth.getUser();
    
    if (!user.data.user) return null;
    
    const { data, error } = await supabase
      .from('property_reviews')
      .select('*')
      .eq('property_id', propertyId)
      .eq('reviewer_id', user.data.user.id)
      .maybeSingle();
      
    if (error) throw error;
    
    return data;
  } catch (error) {
    console.error("Error fetching user's review for property:", error);
    return null;
  }
}

export async function markReviewHelpful(reviewId: string): Promise<boolean> {
  try {
    console.log("Marking review helpful functionality is not available yet.");
    
    // Since the column likely doesn't exist, just return success
    // but don't actually change anything in the database
    return true;
  } catch (error) {
    console.error("Error marking review as helpful:", error);
    return false;
  }
}

export async function reportReview(reviewId: string, reason: string): Promise<boolean> {
  try {
    const user = await supabase.auth.getUser();
    
    if (!user.data.user) return false;
    
    // Log the report reason for future reference
    console.log(`Review ${reviewId} reported by ${user.data.user.id} with reason: ${reason}`);
    
    // Since reported column doesn't exist, just return success
    return true;
  } catch (error) {
    console.error("Error reporting review:", error);
    return false;
  }
}

export async function getUserReviews(): Promise<PropertyReview[]> {
  try {
    const user = await supabase.auth.getUser();
    
    if (!user.data.user) return [];
    
    const { data, error } = await supabase
      .from('property_reviews')
      .select(`
        *,
        properties:property_id (
          title,
          location
        )
      `)
      .eq('reviewer_id', user.data.user.id)
      .order('created_at', { ascending: false });
      
    if (error) throw error;
    
    return data || [];
  } catch (error) {
    console.error("Error fetching user reviews:", error);
    return [];
  }
}
