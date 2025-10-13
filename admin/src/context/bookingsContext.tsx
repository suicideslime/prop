import React from "react";
import type { ReactNode } from "react";
import { deleteBookings, getAllBookings } from "@/services/bookingsService/booking";
import { useQuery } from "@tanstack/react-query";
import type { BookingsPropsType } from "@/types/bookings";
import { useQueryClient } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";

 const BookingsContext = React.createContext<
  BookingsPropsType | undefined
>(undefined);
export const BookingsProvider = ({ children }: { children: ReactNode }) => {
      const queryClient = useQueryClient();
  
  const { data: bookings, isLoading,isError } = useQuery({
    queryKey: ["bookings"],
    queryFn: async () => getAllBookings(),
  });

   const deleteBookingsMutation = useMutation({
    mutationFn: (id: string) => deleteBookings(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["bookings"] });
    },
  });
  return (
    <BookingsContext.Provider value={{ bookings, isLoading,isError,deleteBookingsMutation}}>
      {children}
    </BookingsContext.Provider>
  );
};

export default BookingsContext