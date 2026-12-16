import {Router} from "express"
import { eventController } from "./event.controller";
import auth from "../../middleware/auth";
import authRole from "../../middleware/role";


const router = Router();

router.post("/",auth,authRole("organizer"), eventController.createEvent)
router.get("/",eventController.getAllEvents)
router.get("/:id",eventController.getsingleEvent)

export const eventRouter = router;