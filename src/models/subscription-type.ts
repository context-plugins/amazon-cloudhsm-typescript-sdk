import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SubscriptionType = {
  Production: "PRODUCTION",
} as const;
export type SubscriptionType = (typeof SubscriptionType)[keyof typeof SubscriptionType] | (string & {});

export const subscriptionTypeSchema: EnumSchema<SubscriptionType> =
  s.enumOf<SubscriptionType>(SubscriptionType);
