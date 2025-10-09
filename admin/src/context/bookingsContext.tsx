import React from "react";
import type { ReactNode } from "react";
import { getAllBookings } from "@/services/bookingsService/booking";
import { useQuery } from "@tanstack/react-query";
import type { BookingsPropsType } from "@/types/bookings";

 const BookingsContext = React.createContext<
  BookingsPropsType | undefined
>(undefined);
export const BookingsProvider = ({ children }: { children: ReactNode }) => {
  const { data: bookings, isLoading,isError } = useQuery({
    queryKey: ["bookings"],
    queryFn: async () => getAllBookings(),
  });
  return (
    <BookingsContext.Provider value={{ bookings, isLoading,isError }}>
      {children}
    </BookingsContext.Provider>
  );
};

export default BookingsContext