import express from "express";
import customerRoutes from "./routes/customer.routes";
import categoryRoutes from "./routes/category.routes";
import employeeRoutes from "./routes/employee.routes";
import menuItemRoutes from "./routes/menuItem.routes";
import reservationRoutes from "./routes/reservation.routes";
import orderRoutes from "./routes/order.routes";
import orderItemRoutes from "./routes/orderItem.routes";
import { errorHandler } from "./middlewares/errorHandler";

const app = express();

app.use(express.json());

app.use("/api/customers", customerRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/menu-items", menuItemRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/order-items", orderItemRoutes);
app.use(errorHandler);

app.get("/", (req, res) => {
  res.send("Restaurant API is running!");
});

export default app;