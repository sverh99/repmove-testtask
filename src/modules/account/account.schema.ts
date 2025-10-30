import { ObjectId } from "mongodb";
import { baseModelSchema } from "common/schemas/baseModel.schema.js";
import z from "zod";

export enum AccountScope {
  Account = "account",
  Prospect = "prospect",
  Child = "child",
}

export const accountSchema = z.strictObject({
  _id: z.instanceof(ObjectId),
  name: z.string(),
  scope: z.enum(AccountScope),
  ...baseModelSchema.shape,
});

export type AccountModel = z.infer<typeof accountSchema>;
