/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  Currencies,
  Languages,
  PaymentPurposes,
  SpendbackController,
  SpendbackListResult,
  SpendbackResult,
  TransferStatuses,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('SpendbackController', () => {
  let controller : SpendbackController;

  beforeAll(() => {
    controller = new SpendbackController(testClient);
  });

  it('should Test List Spendbacks', async () => {
    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listSpendbacks(page, pageSize, filter, sort, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SpendbackListResult = {
      payload: [
        {
          token: 'spnd-c62fd949-78ef-4f32-aef7-5de8d0c6f4a7',
          amount: 300,
          clientSpendbackId: '8c3b61d7-1f5a-4bb9-8ffc-ac756c27a3e1',
          created: '2021-06-08T19:30:03Z',
          currency: Currencies.USD,
          destinationToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
          memo: 'Spendback 1 Memo',
          note: 'Spendback 1 Note',
          purpose: PaymentPurposes.EXPENSE,
          sourceToken: 'user-b41dee0e-f1ca-4e1b-9e1e-e95d13ad8fa2',
          status: TransferStatuses.ACCEPTED,
          receiptToken: 'rcpt-4aaa0738-24d9-40bd-a548-18932a6c7f5c',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-c62fd949-78ef-4f32-aef7-5de8d0c6f4a7',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'spnd-9d769a60-4d59-4905-bb46-8f6856121f2a',
          amount: 35,
          clientSpendbackId: '37ebee96-eb48-4689-8079-b650e2a4e753',
          created: '2021-06-08T19:31:56Z',
          currency: Currencies.USD,
          destinationToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
          memo: 'Spendback 1 Memo',
          note: 'Spendback 1 Note',
          purpose: PaymentPurposes.EXPENSE,
          sourceToken: 'user-b41dee0e-f1ca-4e1b-9e1e-e95d13ad8fa2',
          status: TransferStatuses.CANCELLED,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-9d769a60-4d59-4905-bb46-8f6856121f2a',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'spnd-bc16fb78-e391-4796-8a82-4fe7d7473c1a',
          amount: 100,
          clientSpendbackId: '35bc04d0-e98f-4ca9-817b-d62c3b320d6f',
          created: '2021-06-08T19:33:18Z',
          currency: Currencies.USD,
          destinationToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
          memo: 'Spendback 1 Memo',
          note: 'Spendback 1 Note',
          purpose: PaymentPurposes.EXPENSE,
          sourceToken: 'user-b41dee0e-f1ca-4e1b-9e1e-e95d13ad8fa2',
          status: TransferStatuses.ACCEPTED,
          receiptToken: 'rcpt-6dbd9a70-75c9-49b7-aff6-34708ed491df',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-bc16fb78-e391-4796-8a82-4fe7d7473c1a',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'spnd-4d14117c-3e8b-4275-9863-f85762ac32fb',
          amount: 100,
          clientSpendbackId: 'SPENDBACKRETURN-79f6126943bd451f99bb38649da1ea10',
          created: '2021-06-08T19:34:33Z',
          currency: Currencies.USD,
          destinationToken: 'acct-70739320-c917-425c-a77a-d647c65fd175',
          sourceToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
          status: TransferStatuses.FAILED,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-4d14117c-3e8b-4275-9863-f85762ac32fb',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'spnd-25b877b2-fb00-4c9a-a464-f91a6597e752',
          amount: 20,
          clientSpendbackId: '9b97af1c-53b6-42a0-b19c-eaffdc48a854',
          created: '2021-06-08T19:35:00Z',
          currency: Currencies.USD,
          destinationToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
          memo: 'Spendback 1 Memo',
          note: 'Spendback 1 Note',
          purpose: PaymentPurposes.EXPENSE,
          sourceToken: 'user-b41dee0e-f1ca-4e1b-9e1e-e95d13ad8fa2',
          status: TransferStatuses.ACCEPTED,
          receiptToken: 'rcpt-e69b9edb-23c3-4a47-900c-60b7addbbae2',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-25b877b2-fb00-4c9a-a464-f91a6597e752',
              params: {
                rel: 'self',
              },
            }
          ],
        }
      ],
      meta: {
        pageNo: '1',
        pageSize: '5',
        pageCount: '13',
        recordCount: '64',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/spend-back?page=1&pageSize=5&language=en-US',
          params: {
            rel: 'self',
          },
        }
      ],
    };
    (expected.payload ?? [])[0].autoAcceptQuote = 'False';
    (expected.payload ?? [])[1].autoAcceptQuote = 'False';
    (expected.payload ?? [])[2].autoAcceptQuote = 'True';
    (expected.payload ?? [])[3].autoAcceptQuote = 'True';
    (expected.payload ?? [])[4].autoAcceptQuote = 'True';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Create Spendback Quote', async () => {
    const response = await makeApiCall(
      () => controller.createSpendbackQuote(undefined)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SpendbackResult = {
      token: 'spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
      amount: 300,
      clientSpendbackId: '08c6d59d-a04d-4603-8104-10c9d4c61f0d',
      created: '2022-05-02T16:45:09Z',
      currency: Currencies.USD,
      destinationToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      memo: 'Spendback 1 Memo',
      note: 'Spendback 1 Note',
      purpose: PaymentPurposes.EXPENSE,
      sourceToken: 'user-2bbfc967-d12e-4647-a887-d905172fb4bc',
      status: TransferStatuses.PENDINGACCEPTANCE,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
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

  it('should Test Create Spendback Quote1', async () => {
    const response = await makeApiCall(
      () => controller.createSpendbackQuote(undefined)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SpendbackResult = {
      token: 'spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
      amount: 300,
      clientSpendbackId: '08c6d59d-a04d-4603-8104-10c9d4c61f0d',
      created: '2022-05-02T16:45:09Z',
      currency: Currencies.USD,
      destinationToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      memo: 'Spendback 1 Memo',
      note: 'Spendback 1 Note',
      purpose: PaymentPurposes.EXPENSE,
      sourceToken: 'user-2bbfc967-d12e-4647-a887-d905172fb4bc',
      status: TransferStatuses.PENDINGACCEPTANCE,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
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

  it('should Test Retrieve Spendback', async () => {
    const spendbackToken = 'spnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.retrieveSpendback(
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

    const expected: SpendbackResult = {
      token: 'spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
      amount: 300,
      clientSpendbackId: '08c6d59d-a04d-4603-8104-10c9d4c61f0d',
      created: '2022-05-02T16:45:09Z',
      currency: Currencies.USD,
      destinationToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      memo: 'Spendback 1 Memo',
      note: 'Spendback 1 Note',
      purpose: PaymentPurposes.EXPENSE,
      sourceToken: 'user-2bbfc967-d12e-4647-a887-d905172fb4bc',
      status: TransferStatuses.PENDINGACCEPTANCE,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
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

  it('should Test Accept Spendback Quote', async () => {
    const spendbackToken = 'spnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const response = await makeApiCall(
      () => controller.acceptSpendbackQuote(spendbackToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SpendbackResult = {
      token: 'spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
      amount: 300,
      clientSpendbackId: '08c6d59d-a04d-4603-8104-10c9d4c61f0d',
      created: '2022-05-02T16:45:09Z',
      currency: Currencies.USD,
      destinationToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      memo: 'Spendback 1 Memo',
      note: 'Spendback 1 Note',
      purpose: PaymentPurposes.EXPENSE,
      sourceToken: 'user-2bbfc967-d12e-4647-a887-d905172fb4bc',
      status: TransferStatuses.PENDINGACCEPTANCE,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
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

  it('should Test Accept Spendback Quote1', async () => {
    const spendbackToken = 'spnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const response = await makeApiCall(
      () => controller.acceptSpendbackQuote(spendbackToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SpendbackResult = {
      token: 'spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
      amount: 300,
      clientSpendbackId: '08c6d59d-a04d-4603-8104-10c9d4c61f0d',
      created: '2022-05-02T16:45:09Z',
      currency: Currencies.USD,
      destinationToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      memo: 'Spendback 1 Memo',
      note: 'Spendback 1 Note',
      purpose: PaymentPurposes.EXPENSE,
      sourceToken: 'user-2bbfc967-d12e-4647-a887-d905172fb4bc',
      status: TransferStatuses.PENDINGACCEPTANCE,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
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

  it('should Test Cancel Spendback Quote', async () => {
    const spendbackToken = 'spnd-c39437e1-dc80-4293-8211-c14b5a32f762';

    const response = await makeApiCall(
      () => controller.cancelSpendbackQuote(spendbackToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: SpendbackResult = {
      token: 'spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
      amount: 300,
      clientSpendbackId: '08c6d59d-a04d-4603-8104-10c9d4c61f0d',
      created: '2022-05-02T16:45:09Z',
      currency: Currencies.USD,
      destinationToken: 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860',
      memo: 'Spendback 1 Memo',
      note: 'Spendback 1 Note',
      purpose: PaymentPurposes.EXPENSE,
      sourceToken: 'user-2bbfc967-d12e-4647-a887-d905172fb4bc',
      status: TransferStatuses.PENDINGACCEPTANCE,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/spend-back/spnd-4c414196-d3dd-4233-a729-6fc2da0810eb',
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
