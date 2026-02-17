/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CreateSpendbackRefundQuote,
  Languages,
  SpendbackRefundsController,
} from '../src';
import { testClient } from './testClient.js';
import { expectHeadersToMatch, makeApiCall } from './testHelper.js';

describe('SpendbackRefundsController', () => {
  let controller : SpendbackRefundsController;

  beforeAll(() => {
    controller = new SpendbackRefundsController(testClient);
  });

  it('should Test List Spendback Refunds', async () => {
    const spendbackToken = 'spnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listSpendbackRefunds(
        spendbackToken,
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
  });

  it('should Test Create Spendback Refund Quote', async () => {
    const spendbackToken = 'spnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const body: CreateSpendbackRefundQuote = {
      amount: 1.13,
    };

    const response = await makeApiCall(
      () => controller.createSpendbackRefundQuote(spendbackToken, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Cancel Spendback Refund Quote', async () => {
    const spendbackToken = 'spnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const refundToken = 'rfnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const response = await makeApiCall(
      () => controller.cancelSpendbackRefundQuote(spendbackToken, refundToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Retrieve Spendback Refund', async () => {
    const spendbackToken = 'spnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const refundToken = 'rfnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.retrieveSpendbackRefund(
        spendbackToken,
        refundToken,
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
  });

  it('should Test Accept Spendback Refund Quote', async () => {
    const spendbackToken = 'spnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const refundToken = 'rfnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const response = await makeApiCall(
      () => controller.acceptSpendbackRefundQuote(spendbackToken, refundToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });
});
