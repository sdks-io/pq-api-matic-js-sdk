/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CreateWebhookRequest,
  Languages,
  WebhookNamespaces,
  WebhooksController,
  WebhookSubscriptionListResult,
  WebhookSubscriptionResult,
  WebhookSubscriptionStatuses,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('WebhooksController', () => {
  let controller : WebhooksController;

  beforeAll(() => {
    controller = new WebhooksController(testClient);
  });

  it('should Test List Subscriptions', async () => {
    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listSubscriptions(
        page,
        pageSize,
        filter,
        sort,
        language
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: WebhookSubscriptionListResult = {
      payload: [
        {
          token: 'webh-4cdcb012-8b3f-453f-af4f-c29e6091db92',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2021-08-09T18:31:55Z',
          url: 'https://api.sandbox.payquicker.io/integrations/internal/twohundred',
          namespace: WebhookNamespaces.PREPAIDCARDSUPDATEDSTATUSCLOSEDSTOLEN,
          status: WebhookSubscriptionStatuses.SUBSCRIBED,
          links: [
            {
              href: 'https://platform.mypayquicker.dev/api/v2/webhooks/webh-4cdcb012-8b3f-453f-af4f-c29e6091db92',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2021-08-09T18:31:55Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PAPERCHECKSUPDATEDSTATUSREDEEMED,
          status: WebhookSubscriptionStatuses.SUBSCRIBED,
          links: [
            {
              href: 'https://platform.mypayquicker.dev/api/v2/webhooks/webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.USERSCREATED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.USERSUPDATEDSTATUSREGISTRATIONINPROGRESS,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.USERSUPDATEDSTATUSREGISTRATIONCOMPLETE,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.USERSUPDATEDKYCREQUIRED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.USERSUPDATEDKYCPROVIDED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.USERSUPDATEDKYCREJECTED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.USERSUPDATEDKYCAPPROVED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PREPAIDCARDSCREATED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PREPAIDCARDSUPDATEDSTATUSACTIVE,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PREPAIDCARDSUPDATEDSTATUSCLOSED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PREPAIDCARDSUPDATEDSTATUSCLOSEDLOST,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PREPAIDCARDSUPDATEDSTATUSPENDINGACTIVATION,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PREPAIDCARDSUPDATEDSTATUSPENDINGORDER,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PREPAIDCARDSUPDATEDSTATUSSUSPENDED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.BANKACCOUNTSCREATED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.BANKACCOUNTSUPDATEDSTATUSAPPROVED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.BANKACCOUNTSUPDATEDSTATUSDELETED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.BANKACCOUNTSUPDATEDSTATUSCOMPLIANCEHOLD,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.BANKACCOUNTSUPDATEDDETAILSMODIFIED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PAPERCHECKSCREATED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PAPERCHECKSUPDATEDSTATUSINPROGRESS,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PAPERCHECKSUPDATEDSTATUSCANCELLED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PAPERCHECKSUPDATEDDETAILSMODIFIED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.TRANSFERQUOTESCREATED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.TRANSFERQUOTESACCEPTED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.TRANSFERQUOTESVOIDED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.TRANSFERQUOTESCANCELLED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PAYMENTQUOTESCREATED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PAYMENTQUOTESACCEPTED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PAYMENTQUOTESVOIDED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PAYMENTQUOTESCANCELLED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.SPENDBACKQUOTESCREATED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.SPENDBACKQUOTESACCEPTED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.SPENDBACKQUOTESVOIDED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.SPENDBACKQUOTESCANCELLED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSCREATED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSUPDATEDSTATUSCOMPLETED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSUPDATEDSTATUSCANCELLED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSUPDATEDSTATUSREFUNDED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSUPDATEDSTATUSFAILED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSUPDATEDSTATUSPENDING,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSUPDATEDSTATUSSCHEDULED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSUPDATEDSTATUSPROCESSING,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSUPDATEDSTATUSREVERSED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSUPDATEDDETAILSMODIFIED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.USEREVENTSSTARTED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.USEREVENTSUPDATED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.USEREVENTSCOMPLETED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.RECEIPTSUPDATEDSTATUSRETURNED,
          status: WebhookSubscriptionStatuses.AVAILABLE,
        },
        {
          token: 'webh-4de2d5d8-f04a-4fe1-bff0-8d343295f24e',
          created: '2020-07-24T14:53:08Z',
          lastUpdated: '2020-07-24T14:53:08Z',
          url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
          namespace: WebhookNamespaces.PREPAIDCARDSUPDATEDSTATUSPENDINGRELEASE,
          status: WebhookSubscriptionStatuses.AVAILABLE,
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
          href: 'https://platform.mypayquicker.dev/api/v2/webhooks',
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

  it('should Test Update Subscription', async () => {
    const body: CreateWebhookRequest = {
      namespace: WebhookNamespaces.PAYMENTQUOTESACCEPTED,
      url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
    };

    const response = await makeApiCall(
      () => controller.updateSubscription(body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: WebhookSubscriptionResult = {
      token: 'webh-c33c81ab-9fd7-4835-8cf9-1b23473e1163',
      created: '2020-07-24T14:53:08Z',
      lastUpdated: '2022-04-13T05:53:48Z',
      url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
      namespace: WebhookNamespaces.PAYMENTQUOTESACCEPTED,
      status: WebhookSubscriptionStatuses.SUBSCRIBED,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/webhooks/webh-c33c81ab-9fd7-4835-8cf9-1b23473e1163',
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

  it('should Test Create Subscription', async () => {
    const body: CreateWebhookRequest = {
      namespace: WebhookNamespaces.PAYMENTQUOTESACCEPTED,
      url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
    };

    const response = await makeApiCall(
      () => controller.createSubscription(body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: WebhookSubscriptionResult = {
      token: 'webh-c33c81ab-9fd7-4835-8cf9-1b23473e1163',
      created: '2020-07-24T14:53:08Z',
      lastUpdated: '2022-04-13T05:53:48Z',
      url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
      namespace: WebhookNamespaces.PAYMENTQUOTESACCEPTED,
      status: WebhookSubscriptionStatuses.SUBSCRIBED,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/webhooks/webh-c33c81ab-9fd7-4835-8cf9-1b23473e1163',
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

  it('should Test Create Subscription1', async () => {
    const body: CreateWebhookRequest = {
      namespace: WebhookNamespaces.PAYMENTQUOTESACCEPTED,
      url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
    };

    const response = await makeApiCall(
      () => controller.createSubscription(body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: WebhookSubscriptionResult = {
      token: 'webh-c33c81ab-9fd7-4835-8cf9-1b23473e1163',
      created: '2020-07-24T14:53:08Z',
      lastUpdated: '2022-04-13T05:53:48Z',
      url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
      namespace: WebhookNamespaces.PAYMENTQUOTESACCEPTED,
      status: WebhookSubscriptionStatuses.SUBSCRIBED,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/webhooks/webh-c33c81ab-9fd7-4835-8cf9-1b23473e1163',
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

  it('should Test Retrieve Subscription', async () => {
    const webhookToken = 'webh-2dd54a53-3814-4ce1-862f-dc06b09ead4a';

    const response = await makeApiCall(
      () => controller.retrieveSubscription(webhookToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: WebhookSubscriptionResult = {
      token: 'webh-c33c81ab-9fd7-4835-8cf9-1b23473e1163',
      created: '2020-07-24T14:53:08Z',
      lastUpdated: '2022-04-13T05:53:48Z',
      url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
      namespace: WebhookNamespaces.PAYMENTQUOTESACCEPTED,
      status: WebhookSubscriptionStatuses.SUBSCRIBED,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/webhooks/webh-c33c81ab-9fd7-4835-8cf9-1b23473e1163',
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

  it('should Test Delete Subscription', async () => {
    const webhookToken = 'webh-2dd54a53-3814-4ce1-862f-dc06b09ead4a';

    const response = await makeApiCall(
      () => controller.deleteSubscription(webhookToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: WebhookSubscriptionResult = {
      token: 'webh-c33c81ab-9fd7-4835-8cf9-1b23473e1163',
      created: '2020-07-24T14:53:08Z',
      lastUpdated: '2022-04-13T05:53:48Z',
      url: 'https://fawebhookreceiver.azurewebsites.net/api/receive',
      namespace: WebhookNamespaces.PAYMENTQUOTESACCEPTED,
      status: WebhookSubscriptionStatuses.SUBSCRIBED,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/webhooks/webh-c33c81ab-9fd7-4835-8cf9-1b23473e1163',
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
