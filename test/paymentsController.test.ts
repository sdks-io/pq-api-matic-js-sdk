/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  Currencies,
  Languages,
  PaymentListResult,
  PaymentPurposes,
  PaymentResult,
  PaymentsController,
  TransferStatuses,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('PaymentsController', () => {
  let controller : PaymentsController;

  beforeAll(() => {
    controller = new PaymentsController(testClient);
  });

  it('should Test List Payments', async () => {
    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listPayments(page, pageSize, filter, sort, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PaymentListResult = {
      payload: [
        {
          token: 'pmnt-9ed0cd25-aaf5-4683-9a29-b02a9dc40400',
          amount: -1500,
          clientPaymentId: '3cdb0e3f-666a-4a32-86e3-676c8593262a',
          created: '2021-06-08T19:25:13Z',
          currency: Currencies.USD,
          destinationToken: 'user-b41dee0e-f1ca-4e1b-9e1e-e95d13ad8fa2',
          memo: 'Payment 1 Memo',
          note: 'Payment 1 Note',
          purpose: PaymentPurposes.INCOME,
          sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
          status: TransferStatuses.ACCEPTED,
          receiptToken: 'rcpt-c05ac500-c5b0-4870-8e66-1004eee26e4b',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/payments/pmnt-9ed0cd25-aaf5-4683-9a29-b02a9dc40400',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'pmnt-5cd70578-fabd-4bed-8e60-af69addb21a1',
          amount: 120,
          clientPaymentId: '6739f368-fa91-46d3-a221-5cd0d75be85a',
          created: '2021-06-08T19:26:04Z',
          currency: Currencies.USD,
          destinationToken: 'user-b41dee0e-f1ca-4e1b-9e1e-e95d13ad8fa2',
          memo: 'Payment 1 Memo',
          note: 'Payment 1 Note',
          purpose: PaymentPurposes.INCOME,
          sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
          status: TransferStatuses.CANCELLED,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/payments/pmnt-5cd70578-fabd-4bed-8e60-af69addb21a1',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'pmnt-cb279676-6ecf-46e5-b5c8-96f0b6b9ae59',
          amount: -50,
          clientPaymentId: '9422dab5-2ea8-47af-8d25-a10aef6efa50',
          created: '2021-06-08T19:26:26Z',
          currency: Currencies.USD,
          destinationToken: 'user-b41dee0e-f1ca-4e1b-9e1e-e95d13ad8fa2',
          memo: 'Payment 1 Memo',
          note: 'Payment 1 Note',
          purpose: PaymentPurposes.INCOME,
          sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
          status: TransferStatuses.ACCEPTED,
          receiptToken: 'rcpt-b1d53179-dd25-4f53-b9ae-d3f23832b7a8',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/payments/pmnt-cb279676-6ecf-46e5-b5c8-96f0b6b9ae59',
              params: {
                rel: 'self',
              },
            }
          ],
        }
      ],
      meta: {
        pageNo: '1',
        pageSize: '3',
        pageCount: '99',
        recordCount: '296',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/payments?page=1&pageSize=3&language=en-US',
          params: {
            rel: 'self',
          },
        }
      ],
    };
    (expected.payload ?? [])[0].autoAcceptQuote = 'False';
    (expected.payload ?? [])[1].autoAcceptQuote = 'False';
    (expected.payload ?? [])[2].autoAcceptQuote = 'True';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Create Payment Quote', async () => {
    const response = await makeApiCall(
      () => controller.createPaymentQuote(undefined)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PaymentResult = {
      token: 'pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
      amount: -1500,
      clientPaymentId: 'de6269af-e3b0-4d4b-801d-367776b32f63',
      created: '2022-04-26T15:16:18Z',
      currency: Currencies.USD,
      destinationToken: 'dest-2bbfc967-d12e-4647-a887-d905172fb4bc',
      memo: 'Payment 1 Memo',
      note: 'Payment 1 Note',
      purpose: PaymentPurposes.INCOME,
      sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      status: TransferStatuses.ACCEPTED,
      receiptToken: 'rcpt-30bfaaf3-69bc-4ed5-ad6a-d38705cf0281',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/payments/pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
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
    expected['autoAcceptQuote'] = 'False';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Create Payment Quote1', async () => {
    const response = await makeApiCall(
      () => controller.createPaymentQuote(undefined)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PaymentResult = {
      token: 'pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
      amount: -1500,
      clientPaymentId: 'de6269af-e3b0-4d4b-801d-367776b32f63',
      created: '2022-04-26T15:16:18Z',
      currency: Currencies.USD,
      destinationToken: 'dest-2bbfc967-d12e-4647-a887-d905172fb4bc',
      memo: 'Payment 1 Memo',
      note: 'Payment 1 Note',
      purpose: PaymentPurposes.INCOME,
      sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      status: TransferStatuses.ACCEPTED,
      receiptToken: 'rcpt-30bfaaf3-69bc-4ed5-ad6a-d38705cf0281',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/payments/pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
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
    expected['autoAcceptQuote'] = 'False';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retrieve Payment', async () => {
    const paymentToken = 'pmnt-d3ff8a0d-aec9-49a6-a95b-6191aebeca20';

    const filter = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.retrievePayment(paymentToken, filter, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PaymentResult = {
      token: 'pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
      amount: -1500,
      clientPaymentId: 'de6269af-e3b0-4d4b-801d-367776b32f63',
      created: '2022-04-26T15:16:18Z',
      currency: Currencies.USD,
      destinationToken: 'dest-2bbfc967-d12e-4647-a887-d905172fb4bc',
      memo: 'Payment 1 Memo',
      note: 'Payment 1 Note',
      purpose: PaymentPurposes.INCOME,
      sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      status: TransferStatuses.ACCEPTED,
      receiptToken: 'rcpt-30bfaaf3-69bc-4ed5-ad6a-d38705cf0281',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/payments/pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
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
    expected['autoAcceptQuote'] = 'False';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Accept Payment Quote', async () => {
    const paymentToken = 'pmnt-d3ff8a0d-aec9-49a6-a95b-6191aebeca20';

    const response = await makeApiCall(
      () => controller.acceptPaymentQuote(paymentToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PaymentResult = {
      token: 'pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
      amount: -1500,
      clientPaymentId: 'de6269af-e3b0-4d4b-801d-367776b32f63',
      created: '2022-04-26T15:16:18Z',
      currency: Currencies.USD,
      destinationToken: 'dest-2bbfc967-d12e-4647-a887-d905172fb4bc',
      memo: 'Payment 1 Memo',
      note: 'Payment 1 Note',
      purpose: PaymentPurposes.INCOME,
      sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      status: TransferStatuses.ACCEPTED,
      receiptToken: 'rcpt-30bfaaf3-69bc-4ed5-ad6a-d38705cf0281',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/payments/pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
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
    expected['autoAcceptQuote'] = 'False';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Accept Payment Quote1', async () => {
    const paymentToken = 'pmnt-d3ff8a0d-aec9-49a6-a95b-6191aebeca20';

    const response = await makeApiCall(
      () => controller.acceptPaymentQuote(paymentToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PaymentResult = {
      token: 'pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
      amount: -1500,
      clientPaymentId: 'de6269af-e3b0-4d4b-801d-367776b32f63',
      created: '2022-04-26T15:16:18Z',
      currency: Currencies.USD,
      destinationToken: 'dest-2bbfc967-d12e-4647-a887-d905172fb4bc',
      memo: 'Payment 1 Memo',
      note: 'Payment 1 Note',
      purpose: PaymentPurposes.INCOME,
      sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      status: TransferStatuses.ACCEPTED,
      receiptToken: 'rcpt-30bfaaf3-69bc-4ed5-ad6a-d38705cf0281',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/payments/pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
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
    expected['autoAcceptQuote'] = 'False';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Cancel Payment Quote', async () => {
    const paymentToken = 'pmnt-d3ff8a0d-aec9-49a6-a95b-6191aebeca20';

    const response = await makeApiCall(
      () => controller.cancelPaymentQuote(paymentToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PaymentResult = {
      token: 'pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
      amount: -1500,
      clientPaymentId: 'de6269af-e3b0-4d4b-801d-367776b32f63',
      created: '2022-04-26T15:16:18Z',
      currency: Currencies.USD,
      destinationToken: 'dest-2bbfc967-d12e-4647-a887-d905172fb4bc',
      memo: 'Payment 1 Memo',
      note: 'Payment 1 Note',
      purpose: PaymentPurposes.INCOME,
      sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      status: TransferStatuses.ACCEPTED,
      receiptToken: 'rcpt-30bfaaf3-69bc-4ed5-ad6a-d38705cf0281',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/payments/pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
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
    expected['autoAcceptQuote'] = 'False';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retract Payment', async () => {
    const paymentToken = 'pmnt-d3ff8a0d-aec9-49a6-a95b-6191aebeca20';

    const response = await makeApiCall(
      () => controller.retractPayment(paymentToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PaymentResult = {
      token: 'pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
      amount: -1500,
      clientPaymentId: 'de6269af-e3b0-4d4b-801d-367776b32f63',
      created: '2022-04-26T15:16:18Z',
      currency: Currencies.USD,
      destinationToken: 'dest-2bbfc967-d12e-4647-a887-d905172fb4bc',
      memo: 'Payment 1 Memo',
      note: 'Payment 1 Note',
      purpose: PaymentPurposes.INCOME,
      sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      status: TransferStatuses.ACCEPTED,
      receiptToken: 'rcpt-30bfaaf3-69bc-4ed5-ad6a-d38705cf0281',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/payments/pmnt-37be18b6-301a-4a37-8723-ddf645abcdb7',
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
    expected['autoAcceptQuote'] = 'False';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
