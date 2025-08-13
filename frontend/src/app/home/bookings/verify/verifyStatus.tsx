"use client";

import Loading from "@/components/loading/loadingBooking";
import VerificationPage from "@/components/verificationPage";
import React, { useEffect, useState } from "react";
import { useConfirmPayment } from "@/hooks/useConfirmPayment";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";

function VerifyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [reference, setReference] = useState(null);

  // Delay setting reference until after mount to avoid SSR issues
  useEffect(() => {
    const ref = searchParams.get("reference");
    if (ref) setReference(ref);
  }, [searchParams]);

  const { data, isLoading, isError, error, isSuccess } =
    useConfirmPayment(reference);

  // Handle success & redirect only once
  useEffect(() => {
    if (isSuccess && data) {
      const { status } = data.statusObject || {};
      if (status === "completed") {
        toast.success("Payment confirmation successful");
       
        
          setTimeout(() => {
            router.push("/home/bookings");
          }, 2000);
        
      } else {
        toast.error("Payment confirmation in progress");
      }
    }
  }, [isSuccess, data, router]);
 
  // Handle errors
  useEffect(() => {
    if (isError) {
      toast.error("Payment verification failed");
      console.error(error);
    }
  }, [isError, error]);

  return (
      <div>
        {isLoading && <Loading />}
        {isSuccess && <VerificationPage />}

      </div>
  );
}

export default VerifyPage;
