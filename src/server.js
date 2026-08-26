import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { connectDB } from "./config/db.config.js";
import { PORT } from "./config/env.config.js";

const startServer = async () => {
  await connectDB();

  const servicesRouter = (await import("./routes/services.router.js")).default;
  const bookingsRouter = (await import("./routes/bookings.router.js")).default;

  app.use("/api/services", servicesRouter);
  app.use("/api/bookings", bookingsRouter);

  app.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`);
  });
};

startServer();