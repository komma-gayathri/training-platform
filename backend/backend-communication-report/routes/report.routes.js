import express from "express";
import { verifyToken } from "../../backend-auth-hr/middlewares/auth.middleware.js";
import { authorize } from "../../backend-auth-hr/middlewares/role.middleware.js";
import { getFinalReport } from "../controllers/report.controller.js";

const router = express.Router();

router.get(
  "/final",
  verifyToken,
  authorize("HR"),
  getFinalReport
);

export default router;
