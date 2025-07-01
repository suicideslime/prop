import { useEffect } from "react";
import SubscriptionPlans from "@/components/subscription/SubscriptionPlans";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { mockCurrentUser } from "@/data/mockData";

const Subscriptions = () => {
  const { refreshSubscription } = useSubscription();
  
  useEffect(() => {
    refreshSubscription();
  }, [refreshSubscription]);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="flex-grow py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <h1 className="text-3xl font-bold mb-4">Subscription Plans</h1>
            <p className="text-gray-600">
              Choose the right plan for your real estate needs. Upgrade anytime to unlock additional features.
            </p>
          </div>
          
          <SubscriptionPlans />
        </div>
      </main>
    </div>
  );
};

export default Subscriptions;
