import Globalerror from './middleware/errorhandle';
import logger from './middleware/logger';
import { authRouter } from './modules/auth/auth.route';
import { bookingRouter } from './modules/bookings/booking.route';
import { eventRouter } from './modules/events/event.route';
import { UserRoute } from './modules/users/user.route';

import express, { 
    request,
  type Application, 
  type Request, 
  type Response } 
  from "express"
const app: Application = express()

// middleware
app.use(express.json())
app.use(logger);
app.use(Globalerror)






app.get('/', (req:Request, res:Response) => {
  res.send("Event management api is running")
});

app.use("/api/v1/users", UserRoute);
app.use("/api/v1/events", eventRouter)
app.use("/api/v1/bookings",bookingRouter)
app.use("/api/v1/auth", authRouter)


export default app;