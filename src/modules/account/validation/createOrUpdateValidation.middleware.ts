import { createBodyValidationMiddleware } from "common/middleware/createBodyValidationMiddleware.js";
import { z } from "zod";
import { accountSchema } from "../account.schema.js";

const createOrUpdateValidationSchema = accountSchema
  .pick({
    name: true,
    scope: true,
  })
  .strict();

export type CreateOrUpdatePayload = z.infer<
  typeof createOrUpdateValidationSchema
>;

export const createOrUpdateValidationMiddleware =
  createBodyValidationMiddleware(createOrUpdateValidationSchema);
