
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { ArrowLeft, RefreshCw } from "lucide-react";
import { z } from "zod";
import { UseFormReturn } from "react-hook-form";
import { otpSchema } from "./PhoneAuthForm";

type OTPVerificationFormProps = {
  otpForm: UseFormReturn<z.infer<typeof otpSchema>>;
  isLoading: boolean;
  isResending: boolean;
  onSubmit: (values: z.infer<typeof otpSchema>) => void;
  goBack: () => void;
  phoneNumber: string;
  resendDisabled: boolean;
  resendCountdown: number;
  onResend: () => void;
};

export function OTPVerificationForm({
  otpForm,
  isLoading,
  isResending,
  onSubmit,
  goBack,
  phoneNumber,
  resendDisabled,
  resendCountdown,
  onResend,
}: OTPVerificationFormProps) {
  return (
    <Form {...otpForm}>
      <form onSubmit={otpForm.handleSubmit(onSubmit)} className="space-y-4">
        <div className="flex items-center mb-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="p-0 h-auto"
            onClick={goBack}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            <span>Back</span>
          </Button>
        </div>

        <FormField
          control={otpForm.control}
          name="otp"
          render={({ field }) => (
            <FormItem>
              <FormControl>
                <InputOTP
                  maxLength={6}
                  render={({ slots }) => (
                    <InputOTPGroup>
                      {slots.map((slot, idx) => (
                        <InputOTPSlot key={idx} index={idx} {...slot} />
                      ))}
                    </InputOTPGroup>
                  )}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <p className="text-sm text-muted-foreground text-center">
          Enter the verification code sent to {phoneNumber}
        </p>

        <Button 
          type="submit" 
          className="w-full bg-propitious-primary hover:bg-propitious-primary/90"
          disabled={isLoading}
        >
          {isLoading ? "Verifying..." : "Verify Code"}
        </Button>

        <div className="text-center mt-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onResend}
            disabled={resendDisabled || isResending}
            className="text-sm flex items-center mx-auto"
          >
            {isResending ? (
              <RefreshCw className="h-3 w-3 mr-2 animate-spin" />
            ) : (
              <RefreshCw className="h-3 w-3 mr-2" />
            )}
            {resendDisabled 
              ? `Resend code in ${resendCountdown}s` 
              : "Resend verification code"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
