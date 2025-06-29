
import { useSubscription } from "@/contexts/SubscriptionContext";
import { Button } from "@/components/ui/button";
import { CreditCard, CheckCircle, RefreshCw, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const SubscriptionCard = () => {
  const { subscription, refreshSubscription, isRefreshing } = useSubscription();
  const [isRefreshingLocal, setIsRefreshingLocal] = useState(false);
  
  const handleRefresh = async () => {
    setIsRefreshingLocal(true);
    await refreshSubscription();
    setTimeout(() => setIsRefreshingLocal(false), 500);
  };
  
  const getTierColor = () => {
    switch (subscription.tier) {
      case "premium":
        return "bg-gradient-to-r from-amber-500 to-yellow-400";
      case "enterprise":
        return "bg-gradient-to-r from-purple-600 to-indigo-600";
      case "basic":
        return "bg-gradient-to-r from-blue-500 to-cyan-500";
      default:
        return "bg-gradient-to-r from-gray-400 to-gray-600";
    }
  };
  
  const getFeatureCount = () => {
    switch (subscription.tier) {
      case "enterprise":
        return "All features";
      case "premium":
        return "Advanced features";
      case "basic":
        return "Essential features";
      default:
        return "Basic features";
    }
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const isLimitedBySubscription = () => {
    if (subscription.tier === "free") return true;
    return false;
  };

  return (
    <div className={`rounded-lg p-6 text-white ${getTierColor()}`}>
      <div className="flex justify-between items-start mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-lg font-bold uppercase">{subscription.tier} Plan</h3>
            <button 
              onClick={handleRefresh} 
              disabled={isRefreshing || isRefreshingLocal}
              className="p-1 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <RefreshCw className="h-3.5 w-3.5" 
                style={{ animation: (isRefreshing || isRefreshingLocal) ? 'spin 1s linear infinite' : 'none' }}
              />
            </button>
          </div>
          <p className="text-sm opacity-90">{getFeatureCount()}</p>
        </div>
        <CreditCard className="h-8 w-8" />
      </div>
      
      {subscription.expiryDate && (
        <div className="mb-4">
          <p className="text-sm opacity-80">Valid until</p>
          <p className="font-semibold">{formatDate(subscription.expiryDate)}</p>
        </div>
      )}
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-4 w-4 flex-shrink-0" />
          <span className="text-sm">Up to {subscription.features.maxImages} images per property</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="h-4 w-4 flex-shrink-0" />
          <span className="text-sm">List up to {subscription.features.maxProperties} properties</span>
        </div>
        {subscription.features.priorityListing && (
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm">Priority listing visibility</span>
          </div>
        )}
        {subscription.features.analytics && (
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm">Advanced analytics</span>
          </div>
        )}
        {subscription.features.premiumSupport && (
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 flex-shrink-0" />
            <span className="text-sm">Premium support</span>
          </div>
        )}
      </div>
      
      {isLimitedBySubscription() && (
        <div className="mb-4 p-2 bg-white/10 rounded flex items-start gap-2">
          <AlertTriangle className="h-4 w-4 text-yellow-300 mt-0.5 flex-shrink-0" />
          <div className="text-xs">
            <p className="font-medium">Unlock more with a paid plan:</p>
            <ul className="list-disc pl-4 mt-1 space-y-1">
              <li>More property listings</li>
              <li>Additional images per property</li>
              <li>Priority in search results</li>
            </ul>
          </div>
        </div>
      )}
      
      <Button 
        variant="outline" 
        className="w-full bg-white bg-opacity-20 hover:bg-opacity-30 text-white border-white border-opacity-40"
        asChild
      >
        <Link to="/subscriptions">
          {subscription.tier === "free" ? "Upgrade Plan" : "Manage Subscription"}
        </Link>
      </Button>
    </div>
  );
};

export default SubscriptionCard;
