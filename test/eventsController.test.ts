/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  EventCategoryTypes,
  EventListResult,
  EventRequirementCategories,
  EventRequirements,
  EventsController,
  EventStatuses,
  EventTypes,
  UserAction,
  UserEventResult,
  UserImpact,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('EventsController', () => {
  let controller : EventsController;

  beforeAll(() => {
    controller = new EventsController(testClient);
  });

  it('should Test List Events', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const response = await makeApiCall(() => controller.listEvents(userToken));

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: EventListResult = {
      payload: [
        {
          event: EventCategoryTypes.WALLETREGISTRATION,
          token: 'evnt-4e2f6663-3e37-4bb8-b8f8-4ab1b02bd292',
          canBeCancelled: false,
          eventRequirementCategoryType: EventRequirementCategories.CATEGORYUNDEFINED,
          eventRequirementType: EventRequirements.TYPEUNDEFINED,
          eventStatus: EventStatuses.UNDEFINED,
          eventType: EventTypes.REQUIRED,
          isComplete: false,
          userAction: UserAction.NOACTION,
          userImpact: UserImpact.NOIMPACT,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/events/evnt-4e2f6663-3e37-4bb8-b8f8-4ab1b02bd292',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          event: EventCategoryTypes.WALLETREGISTRATION,
          token: 'evnt-fe7c9063-0c86-400e-89e3-068c2f7e4f65',
          canBeCancelled: false,
          eventRequirementCategoryType: EventRequirementCategories.CATEGORYUNDEFINED,
          eventRequirementType: EventRequirements.TYPEUNDEFINED,
          eventStatus: EventStatuses.UNDEFINED,
          eventType: EventTypes.REQUIRED,
          isComplete: false,
          userAction: UserAction.NOACTION,
          userImpact: UserImpact.NOIMPACT,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/events/evnt-fe7c9063-0c86-400e-89e3-068c2f7e4f65',
              params: {
                rel: 'self',
              },
            }
          ],
        }
      ],
      meta: {
        pageNo: '1',
        pageSize: '100',
        pageCount: '0',
        recordCount: '0',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/events',
          params: {
            rel: 'self',
          },
        }
      ],
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test List Events1', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const response = await makeApiCall(() => controller.listEvents(userToken));

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: EventListResult = {
      payload: [
        {
          event: EventCategoryTypes.WALLETREGISTRATION,
          token: 'evnt-4e2f6663-3e37-4bb8-b8f8-4ab1b02bd292',
          canBeCancelled: false,
          eventRequirementCategoryType: EventRequirementCategories.CATEGORYUNDEFINED,
          eventRequirementType: EventRequirements.TYPEUNDEFINED,
          eventStatus: EventStatuses.UNDEFINED,
          eventType: EventTypes.REQUIRED,
          isComplete: false,
          userAction: UserAction.NOACTION,
          userImpact: UserImpact.NOIMPACT,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/events/evnt-4e2f6663-3e37-4bb8-b8f8-4ab1b02bd292',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          event: EventCategoryTypes.WALLETREGISTRATION,
          token: 'evnt-fe7c9063-0c86-400e-89e3-068c2f7e4f65',
          canBeCancelled: false,
          eventRequirementCategoryType: EventRequirementCategories.CATEGORYUNDEFINED,
          eventRequirementType: EventRequirements.TYPEUNDEFINED,
          eventStatus: EventStatuses.UNDEFINED,
          eventType: EventTypes.REQUIRED,
          isComplete: false,
          userAction: UserAction.NOACTION,
          userImpact: UserImpact.NOIMPACT,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/events/evnt-fe7c9063-0c86-400e-89e3-068c2f7e4f65',
              params: {
                rel: 'self',
              },
            }
          ],
        }
      ],
      meta: {
        pageNo: '1',
        pageSize: '100',
        pageCount: '0',
        recordCount: '0',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/events',
          params: {
            rel: 'self',
          },
        }
      ],
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retrieve Event', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const eventToken = 'evnt-28491de2-5b22-4e30-028a-45901a10baa9';

    const response = await makeApiCall(
      () => controller.retrieveEvent(userToken, eventToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: UserEventResult = {
      event: EventCategoryTypes.WALLETREGISTRATION,
      token: 'evnt-4e2f6663-3e37-4bb8-b8f8-4ab1b02bd292',
      canBeCancelled: false,
      eventRequirementCategoryType: EventRequirementCategories.CATEGORYUNDEFINED,
      eventRequirementType: EventRequirements.TYPEUNDEFINED,
      eventStatus: EventStatuses.UNDEFINED,
      eventType: EventTypes.REQUIRED,
      isComplete: false,
      userAction: UserAction.NOACTION,
      userImpact: UserImpact.NOIMPACT,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/events/evnt-4e2f6663-3e37-4bb8-b8f8-4ab1b02bd292',
          params: {
            rel: 'self',
          },
        }
      ],
      meta: {
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
