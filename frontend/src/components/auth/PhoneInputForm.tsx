
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { z } from "zod";
import { UseFormReturn } from "react-hook-form";
import { phoneSchema } from "./PhoneAuthForm";

type PhoneInputFormProps = {
  form: UseFormReturn<z.infer<typeof phoneSchema>>;
  isLoading: boolean;
  onSubmit: (values: z.infer<typeof phoneSchema>) => void;
};

export function PhoneInputForm({ form, isLoading, onSubmit }: PhoneInputFormProps) {
  // Array of countries with their dial codes for the selector
  const countries = [
    { code: "NG", name: "Nigeria", dialCode: "+234" },
    { code: "GH", name: "Ghana", dialCode: "+233" },
    { code: "KE", name: "Kenya", dialCode: "+254" },
    { code: "ZA", name: "South Africa", dialCode: "+27" },
  ];

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Country/Region</label>
          <FormField
            control={form.control}
            name="countryCode"
            render={({ field }) => (
              <FormItem>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <SelectTrigger className="w-full rounded-md border bg-background">
                    <SelectValue placeholder="Select Country">
                      {field.value && countries.find(c => c.code === field.value) ? 
                        `${countries.find(c => c.code === field.value)?.name} (${countries.find(c => c.code === field.value)?.dialCode})` : 
                        "Select Country"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map(country => (
                      <SelectItem key={country.code} value={country.code} className="cursor-pointer">
                        <div className="flex justify-between w-full">
                          <span>{country.name}</span>
                          <span className="text-gray-500">{country.dialCode}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </FormItem>
            )}
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Phone number</label>
          <FormField
            control={form.control}
            name="phoneNumber"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <Input
                    className="rounded-md"
                    placeholder="Enter your phone number"
                    type="tel"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <p className="text-sm text-muted-foreground">
          We'll call or text to confirm your number. Standard message and data rates apply.
        </p>

        <Button 
          type="submit" 
          className="w-full bg-propitious-primary hover:bg-propitious-primary/90 h-12 text-base font-medium"
          disabled={isLoading}
        >
          {isLoading ? "Processing..." : "Continue"}
        </Button>
      </form>
    </Form>
  );
}
