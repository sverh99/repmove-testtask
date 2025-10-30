import express from "express";
import { createOrUpdateValidationMiddleware } from "./validation/createOrUpdateValidation.middleware.js";
import {
  createAccountController,
  updateAccountController,
  getAccountStatsController,
} from "./account.controller.js";

const router = express.Router();

router.post("/", createOrUpdateValidationMiddleware, createAccountController);
router.put("/:id", createOrUpdateValidationMiddleware, updateAccountController);
router.get("/stats", getAccountStatsController);

export default router;
