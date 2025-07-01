
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAuth } from "./AuthContext";
import { useToast } from "@/hooks/use-toast";

export type SubscriptionTier = "free" | "basic" | "premium" | "enterprise";

interface SubscriptionData {
  isSubscribed: boolean;
  tier: SubscriptionTier;
  expiryDate: Date | null;
  features: {
    maxImages: number;
    maxProperties: number;
    priorityListing: boolean;
    analytics: boolean;
    premiumSupport: boolean;
    enhancedVisibility: boolean;
  };
}

interface SubscriptionContextType {
  subscription: SubscriptionData;
  isLoading: boolean;
  isRefreshing: boolean;
  refreshSubscription: () => Promise<void>;
  upgradeSubscription: (tier: SubscriptionTier) => Promise<void>;
}

const getFeaturesByTier = (tier: SubscriptionTier) => {
  switch (tier) {
    case "enterprise":
      return {
        maxImages: 50,
        maxProperties: 100,
        priorityListing: true,
        analytics: true,
        premiumSupport: true,
        enhancedVisibility: true,
      };
    case "premium":
      return {
        maxImages: 20,
        maxProperties: 50,
        priorityListing: true,
        analytics: true,
        premiumSupport: true,
        enhancedVisibility: false,
      };
    case "basic":
      return {
        maxImages: 15,
        maxProperties: 20,
        priorityListing: false,
        analytics: false,
        premiumSupport: false,
        enhancedVisibility: false,
      };
    default:
      return {
        maxImages: 10,
        maxProperties: 5,
        priorityListing: false,
        analytics: false,
        premiumSupport: false,
        enhancedVisibility: false,
      };
  }
};

const defaultSubscription: SubscriptionData = {
  isSubscribed: false,
  tier: "free",
  expiryDate: null,
  features: getFeaturesByTier("free"),
};

const SubscriptionContext = createContext<SubscriptionContextType>({
  subscription: defaultSubscription,
  isLoading: true,
  isRefreshing: false,
  refreshSubscription: async () => {},
  upgradeSubscription: async () => {},
});

export const useSubscription = () => useContext(SubscriptionContext);

export const SubscriptionProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [subscription, setSubscription] = useState<SubscriptionData>(defaultSubscription);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);

  // This would normally fetch subscription data from a backend
  const fetchSubscription = useCallback(async (force = false) => {
    // Don't refresh too often unless forced
    if (lastRefreshed && !force) {
      const diffMs = new Date().getTime() - lastRefreshed.getTime();
      if (diffMs < 60000) { // Don't refresh more than once per minute
        return;
      }
    }

    const refreshState = force ? setIsRefreshing : setIsLoading;
    refreshState(true);
    
    try {
      // In a real app, this would be an API call to check subscription status
      if (user) {
        const storedData = localStorage.getItem(`subscription_${user.email}`);
        if (storedData) {
          const parsedData = JSON.parse(storedData);
          const tier = parsedData.tier || "free";
          setSubscription({
            ...parsedData,
            tier,
            features: getFeaturesByTier(tier),
            expiryDate: parsedData.expiryDate ? new Date(parsedData.expiryDate) : null,
          });
          setLastRefreshed(new Date());
        } else {
          // No subscription found, set to free
          setSubscription({
            isSubscribed: false,
            tier: "free",
            expiryDate: null,
            features: getFeaturesByTier("free"),
          });
        }
      } else {
        // No user, set to free
        setSubscription({
          isSubscribed: false,
          tier: "free",
          expiryDate: null,
          features: getFeaturesByTier("free"),
        });
      }
    } catch (error) {
      console.error("Failed to fetch subscription:", error);
      toast({
        title: "Subscription Error",
        description: "Could not retrieve your subscription details",
        variant: "destructive",
      });
    } finally {
      refreshState(false);
    }
  }, [user, toast, lastRefreshed]);

  useEffect(() => {
    if (user) {
      fetchSubscription();
    } else {
      setSubscription(defaultSubscription);
      setIsLoading(false);
    }
  }, [user, fetchSubscription]);

  const refreshSubscription = async () => {
    await fetchSubscription(true);
  };

  const upgradeSubscription = async (tier: SubscriptionTier) => {
    setIsRefreshing(true);
    try {
      // In a real app, this would make an API call to process payment
      const expiryDate = new Date();
      expiryDate.setMonth(expiryDate.getMonth() + 1); // 1 month subscription
      
      const newSubscription = {
        isSubscribed: true,
        tier,
        expiryDate: expiryDate.toISOString(),
        features: getFeaturesByTier(tier),
      };
      
      if (user) {
        localStorage.setItem(`subscription_${user.email}`, JSON.stringify(newSubscription));
        setSubscription({
          ...newSubscription,
          features: getFeaturesByTier(tier),
          expiryDate,
        });
      }
      
      toast({
        title: "Subscription Upgraded",
        description: `You are now subscribed to the ${tier} plan.`,
      });
    } catch (error) {
      console.error("Failed to upgrade subscription:", error);
      toast({
        title: "Failed to Upgrade",
        description: "Could not process your subscription. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <SubscriptionContext.Provider
      value={{
        subscription,
        isLoading,
        isRefreshing,
        refreshSubscription,
        upgradeSubscription,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
};
