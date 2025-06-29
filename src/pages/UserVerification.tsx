
import { Helmet } from "react-helmet";
import { useAuth } from "@/contexts/AuthContext";
import DashboardNav from "@/components/DashboardNav";
import VerificationForm from "@/components/user/VerificationForm";
import VerificationBadge from "@/components/user/VerificationBadge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { toVerificationStatus } from "@/utils/userUtils";
import { VerificationStatus } from "@/types/supabase";

const UserVerification = () => {
  const { verificationStatus } = useAuth();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Helmet>
        <title>Account Verification | Propitious</title>
      </Helmet>
      
      <DashboardNav />
      
      <div className="flex-grow container mx-auto px-4 py-8">
        <div className="flex items-center mb-8 gap-4">
          <Button variant="outline" size="sm" className="rounded-full" onClick={() => history.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold">
              Account Verification
              {verificationStatus && 
                <VerificationBadge status={toVerificationStatus(verificationStatus)} />}
            </h1>
            <p className="text-gray-600 mt-1">
              Complete your verification to unlock all features on our platform
            </p>
          </div>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <VerificationForm />
        </div>
      </div>
    </div>
  );
};

export default UserVerification;
