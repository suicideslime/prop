"use client";

import Loading from "@/components/loading/loadingBooking";
import VerificationPage from "@/components/verificationPage";
import React, { useEffect } from "react";
import { useConfirmPayment } from "@/hooks/useConfirmPayment";
import { useSearchParams, useRouter } from "next/navigation";
import { toast } from "react-toastify";

function Page() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const reference = searchParams.get("reference");

  const { data, isLoading, isError, error, isSuccess } =
    useConfirmPayment(reference);
    console.log(data)

  // Handle success & redirect only once
  useEffect(() => {
    if (isSuccess) {
      console.log(data);
      const response = data;
      const {status}= response.statusObject;
      if (status === "completed") {
        toast.success("Payment confirmation successful");
        setTimeout(() => {
            router.push("/home/bookings");
          }, 2000);
     
      }
      if(status !== "completed"){
        toast.error("payment confirmation in progress")
      }
    }
  }, [isSuccess, router]);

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

export default Page;
