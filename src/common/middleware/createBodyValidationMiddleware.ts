import type { ZodType } from "zod";
import type { Request, Response, NextFunction } from "express";
import { z } from "zod";

export const createBodyValidationMiddleware = <T extends ZodType>(
  schema: T
) => {
  return (
    req: Request<{}, {}, z.infer<T>>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({
          errors: error.issues,
        });
      }

      return res.status(500).json();
    }
  };
};
