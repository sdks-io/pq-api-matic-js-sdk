/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  array,
  boolean,
  expandoObject,
  lazy,
  optional,
  Schema,
  string,
} from '../schema.js';
import {
  EventCategoryTypes,
  eventCategoryTypesSchema,
} from './eventCategoryTypes.js';
import {
  EventRequirementCategories,
  eventRequirementCategoriesSchema,
} from './eventRequirementCategories.js';
import {
  EventRequirements,
  eventRequirementsSchema,
} from './eventRequirements.js';
import { EventStatuses, eventStatusesSchema } from './eventStatuses.js';
import { EventTypes, eventTypesSchema } from './eventTypes.js';
import { HateoasSelfRef, hateoasSelfRefSchema } from './hateoasSelfRef.js';
import { MetadataItems, metadataItemsSchema } from './metadataItems.js';
import { UserAction, userActionSchema } from './userAction.js';
import { UserImpact, userImpactSchema } from './userImpact.js';

export interface UserEventResult {
  /** [Token](#/rest/models/structures/token) representing the resource */
  token?: string;
  canBeCancelled?: boolean;
  eventRequirementCategoryType?: EventRequirementCategories;
  eventRequirementType?: EventRequirements;
  /** Indicates the current verification status type of an event. */
  eventStatus?: EventStatuses;
  eventType?: EventTypes;
  isComplete?: boolean;
  userAction?: UserAction;
  userImpact?: UserImpact;
  /** The type of Registration tied to a particular event */
  event: EventCategoryTypes;
  links?: HateoasSelfRef[];
  meta?: MetadataItems;
  [key: string]: unknown;
}

export const userEventResultSchema: Schema<UserEventResult> = lazy(() =>
  expandoObject({
    token: ['token', optional(string())],
    canBeCancelled: ['canBeCancelled', optional(boolean())],
    eventRequirementCategoryType: [
      'eventRequirementCategoryType',
      optional(eventRequirementCategoriesSchema),
    ],
    eventRequirementType: [
      'eventRequirementType',
      optional(eventRequirementsSchema),
    ],
    eventStatus: ['eventStatus', optional(eventStatusesSchema)],
    eventType: ['eventType', optional(eventTypesSchema)],
    isComplete: ['isComplete', optional(boolean())],
    userAction: ['userAction', optional(userActionSchema)],
    userImpact: ['userImpact', optional(userImpactSchema)],
    event: ['event', eventCategoryTypesSchema],
    links: ['links', optional(array(hateoasSelfRefSchema))],
    meta: ['meta', optional(metadataItemsSchema)],
  })
);
