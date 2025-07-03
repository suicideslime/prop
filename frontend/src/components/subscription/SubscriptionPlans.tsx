
import { useState } from "react";
import { useSubscription, SubscriptionTier } from "@/contexts/SubscriptionContext";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import PaymentModal from "@/components/payment/PaymentModal";

const plans = [
  {
    tier: "free" as SubscriptionTier,
    name: "Free",
    price: 0,
    description: "Basic features for casual users",
    features: [
      "Browse property listings",
      "Contact property owners (limited)",
      "Save favorite properties",
      "Up to 5 property listings",
      "Up to 10 images per property"
    ],
  },
  {
    tier: "basic" as SubscriptionTier,
    name: "Basic",
    price: 5000,
    description: "Essential features for home seekers",
    features: [
      "All Free features",
      "View exact property locations",
      "Unlimited property owner contacts",
      "Property alerts",
      "Up to 20 property listings",
      "Up to 15 images per property",
    ],
  },
  {
    tier: "premium" as SubscriptionTier,
    name: "Premium",
    price: 15000,
    description: "Advanced features for serious home seekers",
    features: [
      "All Basic features",
      "Priority property alerts",
      "Virtual property tours",
      "Negotiation assistance",
      "Early access to new listings",
      "Up to 50 property listings",
      "Up to 20 images per property",
      "Advanced analytics",
    ],
  },
  {
    tier: "enterprise" as SubscriptionTier,
    name: "Enterprise",
    price: 50000,
    description: "Complete features for real estate professionals",
    features: [
      "All Premium features",
      "Market analytics and reports",
      "Unlimited listings",
      "Featured property placement",
      "Dedicated account manager",
      "API access",
      "Up to 100 property listings",
      "Up to 50 images per property",
    ],
  },
];

const SubscriptionPlans = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const { subscription, upgradeSubscription, refreshSubscription, isRefreshing } = useSubscription();
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<typeof plans[0] | null>(null);
  const [isRefreshingLocal, setIsRefreshingLocal] = useState(false);
  
  const handleRefresh = async () => {
    setIsRefreshingLocal(true);
    await refreshSubscription();
    setTimeout(() => setIsRefreshingLocal(false), 500);
  };

  const handleSelectPlan = (plan: typeof plans[0]) => {
    if (!user) {
      toast({
        title: "Authentication Required",
        description: "Please log in to subscribe to a plan",
        variant: "default",
      });
      return;
    }

    if (subscription.tier === plan.tier) {
      toast({
        title: "Already Subscribed",
        description: `You are already on the ${plan.name} plan.`,
        variant: "default",
      });
      return;
    }

    if (plan.price === 0) {
      // Free plan doesn't need payment
      upgradeSubscription(plan.tier);
      return;
    }

    setSelectedPlan(plan);
    setPaymentModalOpen(true);
  };

  const handlePaymentSuccess = async (reference: string) => {
    if (selectedPlan) {
      await upgradeSubscription(selectedPlan.tier);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <div className="flex justify-center items-center gap-2">
          <h2 className="text-3xl font-bold">Choose Your Plan</h2>
          <button 
            onClick={handleRefresh} 
            disabled={isRefreshing || isRefreshingLocal}
            className="p-1 rounded-full hover:bg-gray-100 transition-colors"
            title="Refresh subscription status"
          >
            <RefreshCw className="h-4 w-4 text-gray-600" 
              style={{ animation: (isRefreshing || isRefreshingLocal) ? 'spin 1s linear infinite' : 'none' }}
            />
          </button>
        </div>
        <p className="text-gray-600 mt-2">
          Select the plan that best fits your real estate needs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {plans.map((plan) => (
          <Card
            key={plan.tier}
            className={`flex flex-col h-full transition-all ${
              subscription.tier === plan.tier
                ? "border-2 border-propitious-primary shadow-md"
                : "hover:shadow-md hover:border-gray-300"
            }`}
          >
            {subscription.tier === plan.tier && (
              <Badge className="absolute top-4 right-4 bg-propitious-primary">
                Current Plan
              </Badge>
            )}
            <CardHeader>
              <CardTitle className="text-xl font-bold">{plan.name}</CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="mt-4">
                <span className="text-3xl font-bold">
                  {plan.price === 0 ? "Free" : `₦${plan.price.toLocaleString()}`}
                </span>
                {plan.price > 0 && <span className="text-gray-500 ml-1">/month</span>}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <ul className="space-y-2">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button
                onClick={() => handleSelectPlan(plan)}
                className={`w-full ${
                  subscription.tier === plan.tier
                    ? "bg-gray-300 hover:bg-gray-300 cursor-not-allowed"
                    : "bg-propitious-primary hover:bg-propitious-primary/90"
                }`}
                disabled={subscription.tier === plan.tier || isRefreshing}
              >
                {subscription.tier === plan.tier
                  ? "Current Plan"
                  : plan.price === 0
                  ? "Select Plan"
                  : "Subscribe Now"}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Payment Modal */}
      {selectedPlan && (
        <PaymentModal
          isOpen={paymentModalOpen}
          onClose={() => setPaymentModalOpen(false)}
          amount={selectedPlan.price}
          description={`Subscribe to the ${selectedPlan.name} plan`}
          onSuccess={handlePaymentSuccess}
        />
      )}
    </div>
  );
};

export default SubscriptionPlans;
