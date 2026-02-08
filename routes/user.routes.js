import {Router} from "express"
import { findDriver } from "../controllers/user.controller.js";

const router = Router();

router.post("/broadcastOrder", findDriver);

export default router;