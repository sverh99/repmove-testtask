import { ObjectId } from "mongodb";
import db from "database/index.js";
import { type AccountModel, AccountScope } from "./account.schema.js";
import type { CreateOrUpdatePayload } from "./validation/createOrUpdateValidation.middleware.js";

const ACCOUNT_COLLECTION = "accounts";

export const createAccount = async (payload: CreateOrUpdatePayload) => {
  try {
    const collection =
      db.collection<Omit<AccountModel, "_id">>(ACCOUNT_COLLECTION);
    const response = await collection.insertOne({
      ...payload,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    const insertedDocument = await collection.findOne({
      _id: response.insertedId,
    });
    return { success: true, insertedDocument };
  } catch (error) {
    console.error("Failed to create account");
    console.error(error);
    return { success: false, insertedDocument: null };
  }
};

export const updateAccount = async (
  id: string,
  payload: CreateOrUpdatePayload
) => {
  try {
    const collection = db.collection<AccountModel>(ACCOUNT_COLLECTION);
    const updateResponse = await collection.findOneAndUpdate(
      {
        _id: new ObjectId(id),
      },
      {
        $set: {
          ...payload,
          updatedAt: new Date(),
        },
      },
      { returnDocument: "after" }
    );

    return {
      success: true,
      updated: updateResponse,
    };
  } catch (error) {
    console.error("Failed to update account");
    console.error(error);
    return { success: false, updated: null };
  }
};

export const getAccountStats = async () => {
  try {
    const collection = db.collection<AccountModel>(ACCOUNT_COLLECTION);
    const response = await collection
      .aggregate<{ _id: AccountScope; count: number }>([
        {
          $group: {
            _id: "$scope",
            count: { $count: {} },
          },
        },
      ])
      .toArray();

    const accountStatsDefaultValue: Record<AccountScope, number> = {
      [AccountScope.Account]: 0,
      [AccountScope.Child]: 0,
      [AccountScope.Prospect]: 0,
    };

    const formattedResponse = response.reduce((acc, curr) => {
      acc[curr._id] = curr.count;
      return acc;
    }, accountStatsDefaultValue);

    return { success: true, stats: formattedResponse };
  } catch (error) {
    console.error("Failed to get stats");
    console.error(error);
    return { success: false, stats: null };
  }
};
