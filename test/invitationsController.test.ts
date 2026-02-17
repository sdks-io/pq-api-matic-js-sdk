/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CreateInvitation,
  Currencies,
  InvitationsController,
  Languages,
} from '../src';
import { testClient } from './testClient.js';
import { expectHeadersToMatch, makeApiCall } from './testHelper.js';

describe('InvitationsController', () => {
  let controller : InvitationsController;

  beforeAll(() => {
    controller = new InvitationsController(testClient);
  });

  it('should Test List Invitations', async () => {
    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listInvitations(page, pageSize, filter, sort, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Create Invitation', async () => {
    const body: CreateInvitation = {
      currency: Currencies.USD,
    };
    body['amount'] = '1500';
    body['sourceToken'] = 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860';
    body['destinationToken'] = 'dest-ae92315b-6190-4e56-bdf5-c0189ac420a1';
    body['note'] = 'Payment 1 Note';
    body['memo'] = 'Payment 1 Memo';
    body['purpose'] = 'INCOME';
    body['clientPaymentId'] = '929fcf00-5a4f-4613-bd78-ed8dc33797b9';
    body['autoAcceptQuote'] = 'False';
    body['notBefore'] = '2022-04-26T15:16:18Z';
    body['notAfter'] = '2022-04-26T15:19:20Z';

    const response = await makeApiCall(
      () => controller.createInvitation(body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Create Invitation1', async () => {
    const body: CreateInvitation = {
      currency: Currencies.USD,
    };
    body['amount'] = '1500';
    body['sourceToken'] = 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860';
    body['destinationToken'] = 'dest-ae92315b-6190-4e56-bdf5-c0189ac420a1';
    body['note'] = 'Payment 1 Note';
    body['memo'] = 'Payment 1 Memo';
    body['purpose'] = 'INCOME';
    body['clientPaymentId'] = '929fcf00-5a4f-4613-bd78-ed8dc33797b9';
    body['autoAcceptQuote'] = 'False';
    body['notBefore'] = '2022-04-26T15:16:18Z';
    body['notAfter'] = '2022-04-26T15:19:20Z';

    const response = await makeApiCall(
      () => controller.createInvitation(body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Retrieve Invitation', async () => {
    const invitationToken = 'invt-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const filter = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.retrieveInvitation(invitationToken, filter, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Update Invitation', async () => {
    const invitationToken = 'invt-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const response = await makeApiCall(
      () => controller.updateInvitation(invitationToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Update Invitation1', async () => {
    const invitationToken = 'invt-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const response = await makeApiCall(
      () => controller.updateInvitation(invitationToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Cancel Invitation', async () => {
    const invitationToken = 'invt-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const response = await makeApiCall(
      () => controller.cancelInvitation(invitationToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });
});
