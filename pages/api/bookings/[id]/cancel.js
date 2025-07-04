"use strict";
var __awaiter =
    (this && this.__awaiter) ||
    function (thisArg, _arguments, P, generator) {
        function adopt(value) {
            return value instanceof P
                ? value
                : new P(function (resolve) {
                      resolve(value);
                  });
        }
        return new (P || (P = Promise))(function (resolve, reject) {
            function fulfilled(value) {
                try {
                    step(generator.next(value));
                } catch (e) {
                    reject(e);
                }
            }
            function rejected(value) {
                try {
                    step(generator["throw"](value));
                } catch (e) {
                    reject(e);
                }
            }
            function step(result) {
                result.done
                    ? resolve(result.value)
                    : adopt(result.value).then(fulfilled, rejected);
            }
            step(
                (generator = generator.apply(thisArg, _arguments || [])).next()
            );
        });
    };
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
const supabase_1 = require("../../../../backend/lib/supabase");
function handler(req, res) {
    return __awaiter(this, void 0, void 0, function* () {
        if (req.method !== "POST") {
            res.setHeader("Allow", ["POST"]);
            return res.status(405).end(`Method ${req.method} Not Allowed`);
        }
        const { id } = req.query;
        try {
            const {
                data: { user },
            } = yield supabase_1.supabase.auth.getUser();
            if (!user) {
                return res.status(401).json({ error: "Unauthorized" });
            }
            // Check if booking exists and belongs to user
            const { data: booking, error: bookingError } =
                yield supabase_1.supabase
                    .from("bookings")
                    .select("*")
                    .eq("id", id)
                    .eq("user_id", user.id)
                    .single();
            if (bookingError) {
                throw bookingError;
            }
            if (!booking) {
                return res.status(404).json({ error: "Booking not found" });
            }
            if (booking.status === "cancelled") {
                return res
                    .status(400)
                    .json({ error: "Booking is already cancelled" });
            }
            // Update booking status to cancelled
            const { error: updateError } = yield supabase_1.supabase
                .from("bookings")
                .update({ status: "cancelled" })
                .eq("id", id);
            if (updateError) {
                throw updateError;
            }
            res.status(200).json({ message: "Booking cancelled successfully" });
        } catch (error) {
            console.error("Error cancelling booking:", error);
            res.status(500).json({ error: "Failed to cancel booking" });
        }
    });
}
