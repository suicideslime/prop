import { Router } from "express";
import { getAdminAnalytics } from "../analytics.controller";
import { getUsers } from "../users.controller";
import { properties } from "../properties.controller";
import { editBooking,getBookings } from "../bookings.controller";
import { metrics } from "../dashboard.controller";
import { getAllPayments } from "../payments.controller";
const route = Router();

route.get("/analytics", getAdminAnalytics);
route.get("/users", getUsers);
route.get("/properties", properties);
route.patch("/bookings", editBooking);
route.get("/metrics", metrics);
route.get("/bookings",getBookings)
route.get("/payments",getAllPayments)
 
export default route;
