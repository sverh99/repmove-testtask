import type { Request, Response } from "express";
import type { CreateOrUpdatePayload } from "./validation/createOrUpdateValidation.middleware.js";

import * as AccountService from "./account.service.js";

type CreateRequest = Request<{}, {}, CreateOrUpdatePayload>;
type UpdateRequest = Request<{ id: string }, {}, CreateOrUpdatePayload>;

export const createAccountController = async (
  req: CreateRequest,
  res: Response
) => {
  try {
    const data = await AccountService.createAccount(req.body);

    if (!data.success || !data.insertedDocument) {
      return res.status(500).json();
    }

    return res.status(201).json(data.insertedDocument);
  } catch (error) {
    return res.status(500).json();
  }
};

export const updateAccountController = async (
  req: UpdateRequest,
  res: Response
) => {
  try {
    const { id } = req.params;
    const data = await AccountService.updateAccount(id, req.body);

    if (!data.success) {
      return res.status(500).json();
    }

    if (!data.updated) {
      return res.status(404).json();
    }

    return res.status(200).json(data.updated);
  } catch (error) {
    return res.status(500).json();
  }
};

export const getAccountStatsController = async (
  _req: Request,
  res: Response
) => {
  try {
    const response = await AccountService.getAccountStats();

    if (!response.success) {
      return res.status(500).json();
    }

    return res.status(200).json(response.stats);
  } catch (error) {
    return res.status(500).json();
  }
};
