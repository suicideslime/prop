// ... existing code ...

export const fetchAnalyticsData = async (period = '30days') => {
  // TODO: Implement fetchAnalyticsData with your backend
  return {
    propertyStats: [],
    viewsData: [],
    bookingStats: {
      total: 0,
      approved: 0,
      pending: 0,
      rejected: 0,
      cancelled: 0
    },
    revenueData: [],
    occupancyRate: 0,
    propertyPerformance: [],
    reviewsDistribution: []
  };
};

// ... existing code ...
