import DashboardNav from "@/components/DashboardNav";
import { useSubscription } from "@/contexts/SubscriptionContext";
import { Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Saved = () => {
  const { subscription, isLoading } = useSubscription();
  const navigate = useNavigate();

  // Placeholder: List of saved properties (would come from API)
  const saved = [
    { id: "s1", title: "Banana Island Duplex", price: 3750000 },
    { id: "s2", title: "Victoria Island Condo", price: 2000000 }
  ];

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <Loader2 className="h-10 w-10 animate-spin text-gray-400" />
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    );
  }

  if (!subscription || !subscription.tier) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="max-w-md w-full bg-white rounded-lg shadow p-8 text-center">
          <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
          <p className="text-gray-600 mb-4">Could not load your subscription details. Please try again.</p>
          <Button onClick={() => window.location.reload()}>Try Again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="hidden md:block">
        <DashboardNav />
      </aside>
      <main className="flex-1 flex flex-col">
        <div className="md:hidden">
          <DashboardNav />
        </div>
        <section className="p-6 max-w-3xl mx-auto w-full">
          <h1 className="text-2xl font-bold mb-5">Saved Properties</h1>
          {subscription.tier !== "free" ? (
            <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded-md text-sm">
              As a {subscription.tier} subscriber, you can save unlimited properties.
            </div>
          ) : (
            <div className="mb-4 p-3 bg-amber-50 text-amber-700 rounded-md text-sm">
              Free users can save up to 3 properties. Upgrade your plan for unlimited saves.
            </div>
          )}
          
          <ul className="space-y-4">
            {saved.map((p) => (
              <li key={p.id} className="bg-white rounded-lg shadow p-4 flex justify-between items-center">
                <span>
                  <span className="block font-medium">{p.title}</span>
                  <span className="text-gray-500 text-sm">₦{p.price.toLocaleString()}</span>
                </span>
                <a href={`/property/${p.id}`} className="text-propitious-primary hover:underline font-semibold">View</a>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default Saved;
