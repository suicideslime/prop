import { Router } from "express";
import { getAdminAnalytics } from "../analytics.controller";
import { deleteUser, getUsers, updateUser } from "../users.controller";
import { editProperties, properties } from "../properties.controller";
import { editBooking, getBookings } from "../bookings.controller";
import { metrics } from "../dashboard.controller";
import { getAllPayments } from "../payments.controller";
import { propertyController } from "../../properties/properties.module";
import {getBookingsById} from "../bookings.controller"
import { restrictTo } from "../../../middleware/auth.middleware";
const route = Router();

route.get("/analytics", getAdminAnalytics);
route.get("/users", getUsers);
route.delete("/users/:id", deleteUser);
route.patch("/users/:id", updateUser);

// ======Properties======
route
    .get("/properties", properties)
    .delete("/properties", propertyController.delete)
    .patch("/properties", editProperties);

route.patch("/bookings", editBooking);
route.get("/bookings", getBookings);
route.get("/bookings/:id", getBookingsById);

route.get("/metrics", metrics);
route.get("/payments", getAllPayments);

export default route;
