import express from "express";
import { getUser, saveuser } from "../controllers/authcontroller.js";

const router = express.Router();

router.post("/saveuser", saveuser);
router.get("/alluser", getUser);

export default router;
