import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Loader2, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const PaymentVerification = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isVerifying, setIsVerifying] = useState(true);
  const [verified, setVerified] = useState(false);
  const [verificationError, setVerificationError] = useState<string | null>(null);
  
  useEffect(() => {
    const reference = searchParams.get("reference");
    const paymentType = searchParams.get("type");
    
    if (!reference) {
      setVerificationError("No payment reference found");
      toast({
        title: "Invalid Payment",
        description: "No payment reference found.",
        variant: "destructive",
      });
      setIsVerifying(false);
      return;
    }
    
    const verifyPayment = async () => {
      try {
        console.log("Verifying payment with reference:", reference);
        // TODO: Replace with actual backend verification
        // Simulate successful verification
        setVerified(true);
        toast({
          title: "Payment Successful",
          description: "Your payment has been verified successfully.",
        });
        // Update local storage payment status
        const payments = JSON.parse(localStorage.getItem("payments") || "[]");
        const updatedPayments = payments.map((payment: any) => {
          if (payment.reference === reference) {
            return { ...payment, status: "successful" };
          }
          return payment;
        });
        localStorage.setItem("payments", JSON.stringify(updatedPayments));
        // Redirect back to appropriate page based on payment type
        setTimeout(() => {
          if (paymentType === "property") {
            navigate("/my-properties");
          } else if (paymentType === "subscription") {
            navigate("/subscriptions");
          } else {
            navigate("/dashboard");
          }
        }, 2000);
      } catch (error: any) {
        console.error("Verification error:", error);
        setVerificationError(error.message || "Payment verification failed");
        toast({
          title: "Verification Failed",
          description: "Failed to verify your payment. Please contact support.",
          variant: "destructive",
        });
      } finally {
        setIsVerifying(false);
      }
    };
    
    verifyPayment();
  }, [searchParams, navigate, toast]);
  
  const retryVerification = () => {
    setIsVerifying(true);
    setVerificationError(null);
    window.location.reload(); // Force reload to retry
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-sm max-w-md w-full text-center">
        {isVerifying ? (
          <div className="space-y-4">
            <Loader2 className="animate-spin h-8 w-8 mx-auto text-propitious-primary" />
            <h2 className="text-xl font-semibold">Verifying Payment</h2>
            <p className="text-gray-600">Please wait while we verify your payment...</p>
          </div>
        ) : verified ? (
          <div className="space-y-4">
            <div className="h-12 w-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
              <Check className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold">Payment Successful!</h2>
            <p className="text-gray-600">Your payment has been verified successfully.</p>
            <Button
              onClick={() => navigate("/dashboard")}
              className="bg-propitious-primary hover:bg-propitious-primary/90"
            >
              Return to Dashboard
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="h-12 w-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-semibold">Payment Verification Failed</h2>
            <p className="text-gray-600">
              {verificationError || "We couldn't verify your payment. Please contact support."}
            </p>
            <div className="flex flex-col space-y-2">
              <Button
                onClick={retryVerification}
                variant="outline"
              >
                Retry Verification
              </Button>
              <Button
                onClick={() => navigate("/")}
                className="bg-propitious-primary hover:bg-propitious-primary/90"
              >
                Return Home
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PaymentVerification;
