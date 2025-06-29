import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { PhoneInputForm } from "./PhoneInputForm";
import { OTPVerificationForm } from "./OTPVerificationForm";

export const phoneSchema = z.object({
  phoneNumber: z.string().min(10, { message: "Please enter a valid phone number" }),
  countryCode: z.string(),
});

export const otpSchema = z.object({
  otp: z.string().length(6, { message: "Please enter the 6-digit code" }),
});

interface PhoneAuthFormProps {
  authMode: "login" | "register";
  onSuccess: () => void;
}

export const PhoneAuthForm = ({ authMode, onSuccess }: PhoneAuthFormProps) => {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [showOTP, setShowOTP] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [resendDisabled, setResendDisabled] = useState(false);
  const [resendCountdown, setResendCountdown] = useState(0);

  const form = useForm<z.infer<typeof phoneSchema>>({
    resolver: zodResolver(phoneSchema),
    defaultValues: {
      phoneNumber: "",
      countryCode: "NG",
    },
  });

  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      otp: "",
    },
  });

  const handlePhoneAuth = async (values: z.infer<typeof phoneSchema>) => {
    setIsLoading(true);
    try {
      const formattedPhone = formatPhoneNumber(values.countryCode, values.phoneNumber);
      setPhoneNumber(formattedPhone);
      
      // TODO: Implement backend integration
      toast({
        title: "OTP Sent",
        description: `A verification code has been sent to ${formattedPhone}`,
      });
      
      setShowOTP(true);
      startResendCountdown();
    } catch (error: any) {
      console.error("Phone auth error:", error);
      toast({
        title: "Authentication Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOTP = async (values: z.infer<typeof otpSchema>) => {
    setIsLoading(true);
    try {
      // TODO: Implement backend integration
      toast({
        title: authMode === "login" ? "Logged in successfully!" : "Account created successfully!",
        description: "Welcome to Propitious Home Finder Naija",
      });
      onSuccess();
    } catch (error: any) {
      console.error("OTP verification error:", error);
      toast({
        title: "Verification Failed",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (resendDisabled) return;
    
    setIsResending(true);
    try {
      // TODO: Implement backend integration
      toast({
        title: "OTP Resent",
        description: `A new verification code has been sent to ${phoneNumber}`,
      });
      
      startResendCountdown();
    } catch (error: any) {
      console.error("Resend OTP error:", error);
      toast({
        title: "Failed to Resend",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setIsResending(false);
    }
  };

  function formatPhoneNumber(countryCode: string, phone: string): string {
    const cleanPhone = phone.replace(/\D/g, '');
    const phoneWithoutLeadingZero = cleanPhone.startsWith('0') 
      ? cleanPhone.substring(1) 
      : cleanPhone;

    const countryDialCodes: Record<string, string> = {
      "NG": "234",
      "GH": "233",
      "KE": "254",
      "ZA": "27"
    };
    
    return `+${countryDialCodes[countryCode] || countryCode}${phoneWithoutLeadingZero}`;
  }

  function startResendCountdown() {
    setResendDisabled(true);
    setResendCountdown(60);
    const timer = setInterval(() => {
      setResendCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setResendDisabled(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }

  function goBackToPhoneInput() {
    setShowOTP(false);
    otpForm.reset();
  }

  return showOTP ? (
    <OTPVerificationForm
      otpForm={otpForm}
      isLoading={isLoading}
      isResending={isResending}
      onSubmit={handleVerifyOTP}
      goBack={goBackToPhoneInput}
      phoneNumber={phoneNumber}
      resendDisabled={resendDisabled}
      resendCountdown={resendCountdown}
      onResend={handleResendOTP}
    />
  ) : (
    <PhoneInputForm
      form={form}
      isLoading={isLoading}
      onSubmit={handlePhoneAuth}
    />
  );
};
