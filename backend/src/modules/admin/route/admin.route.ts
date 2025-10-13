import { Router } from "express";
import { getAdminAnalytics } from "../analytics.controller";
import { deleteUser, getUsers, updateUser } from "../users.controller";
import { editProperties, properties } from "../properties.controller";
import { editBooking, getBookings } from "../bookings.controller";
import { metrics } from "../dashboard.controller";
import { getAllPayments } from "../payments.controller";
import { propertyController } from "../../properties/properties.module";
import { getBookingsById } from "../bookings.controller";
import {deleteBookings} from "../bookings.controller"
import { getProperty } from "../properties.controller";
import { restrictTo } from "../../../middleware/auth.middleware";
import { catchAsync } from "../../../lib/handlers";
const route = Router();

route.get("/analytics", catchAsync(getAdminAnalytics));
route.get("/users", catchAsync(getUsers));
route.delete("/users/:id", catchAsync(deleteUser));
route.patch("/users/:id", catchAsync(updateUser));

// ======Properties======
route
    .get("/properties", catchAsync(properties))
    .get("/properties/:id", catchAsync(getProperty))
    .delete("/properties/:id", catchAsync(propertyController.delete))
    .patch("/properties/:id", catchAsync(editProperties));

route.patch("/bookings/:id", catchAsync(editBooking));
route.get("/bookings", catchAsync(getBookings));
route.get("/bookings/:id", catchAsync(getBookingsById));
route.delete("/bookings/:id", catchAsync(deleteBookings
));


route.get("/metrics", catchAsync(metrics));
route.get("/payments", catchAsync(getAllPayments));

export default route;
