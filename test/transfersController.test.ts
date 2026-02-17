/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  Currencies,
  Languages,
  LockSideTypes,
  TransferListResult,
  TransferMethodTypes,
  TransferResult,
  TransfersController,
  TransferStatuses,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('TransfersController', () => {
  let controller : TransfersController;

  beforeAll(() => {
    controller = new TransfersController(testClient);
  });

  it('should Test List Transfers', async () => {
    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listTransfers(page, pageSize, filter, sort, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransferListResult = {
      payload: [
        {
          token: 'xfer-337b4c59-821d-4bac-a1dd-c9d7c15e41e8',
          clientTransferId: '1066ab05-84d0-453f-a827-1bd3b2ad9e3d',
          created: '2025-06-23T19:17:22Z',
          deliveryDetails: {
            minimumDeliveryMinutes: 4320,
            maximumDeliveryMinutes: 10080,
          },
          destinationAmount: -14,
          destinationCurrency: Currencies.USD,
          destinationToken: 'dest-80611686-e311-4acd-aeeb-244609a3b12b',
          fee: {
          },
          fxRate: {
            destinationAmount: -14,
            destinationCurrency: Currencies.USD,
            destinationFormattedAmount: '($14.00) USD',
            rate: 1,
            sourceAmount: -14,
            sourceCurrency: Currencies.USD,
            sourceFormattedAmount: '($14.00) USD',
          },
          memo: 'Bank transfer - memo',
          note: 'Bank transfer - note',
          sourceToken: 'user-65ec33d0-4518-41bb-8822-ed58c69e678e',
          status: TransferStatuses.ACCEPTED,
          receiptToken: 'rcpt-337b4c59-821d-4bac-a1dd-c9d7c15e41e8',
          transferLockSide: LockSideTypes.SOURCE,
          transferMethodType: TransferMethodTypes.IACH,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-65ec33d0-4518-41bb-8822-ed58c69e678e/transfers/xfer-337b4c59-821d-4bac-a1dd-c9d7c15e41e8',
              params: {
                rel: 'self',
              },
            }
          ],
        }
      ],
      meta: {
        pageNo: '1',
        pageSize: '2',
        pageCount: '1',
        recordCount: '1',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-65ec33d0-4518-41bb-8822-ed58c69e678e/transfers?page=1&language=en-US&filter=%27transfertype%27=%27BANK_TRANSFER%27&pageSize=2',
          params: {
            rel: 'self',
          },
        }
      ],
    };
    (expected.payload ?? [])[0].fee.category = 'USER';
    (expected.payload ?? [])[0].fee.destinationCountry = 'USA';
    (expected.payload ?? [])[0].fee.destinationCurrency = 'USD';
    (expected.payload ?? [])[0].fee.distribution = 'System.Object[]';
    (expected.payload ?? [])[0].fee.source = 'TRANSACTION';
    (expected.payload ?? [])[0].fee.totalAmount = '-12.5';
    (expected.payload ?? [])[0].fee.transactionAmount = '-14';
    (expected.payload ?? [])[0].fee.type = 'BANK_TRANSFER';
    (expected.payload ?? [])[0].fee.valueAmount = '1.5';
    (expected.payload ?? [])[0].fee.valueType = 'STATIC';
    (expected.payload ?? [])[0].destinationFormattedAmount = '($14.00) USD';
    (expected.payload ?? [])[0].amount = '-14';
    (expected.payload ?? [])[0].formattedAmount = '($14.00) USD';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Create Transfer Quote', async () => {
    const response = await makeApiCall(
      () => controller.createTransferQuote(undefined)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransferResult = {
      token: 'xfer-0722428d-7929-4bb5-a7eb-8526e8fe49e2',
      clientTransferId: 'af1d26c4-07d8-4bba-bdf6-104fda46e896',
      created: '2025-06-24T12:40:53Z',
      deliveryDetails: {
        minimumDeliveryMinutes: 4320,
        maximumDeliveryMinutes: 10080,
      },
      destinationAmount: 14,
      destinationCurrency: Currencies.USD,
      destinationToken: 'dest-80611686-e311-4acd-aeeb-224609a3b12b',
      fee: {
      },
      fxRate: {
        destinationAmount: 14,
        destinationCurrency: Currencies.USD,
        destinationFormattedAmount: '$14.00 USD',
        rate: 1,
        sourceAmount: 14,
        sourceCurrency: Currencies.USD,
        sourceFormattedAmount: '$14.00 USD',
      },
      memo: 'Bank transfer - memo',
      note: 'Bank transfer - note',
      sourceToken: 'user-65ec33d0-4518-41bb-2822-ed58c69e678e',
      status: TransferStatuses.PENDINGACCEPTANCE,
      transferLockSide: LockSideTypes.SOURCE,
      transferMethodType: TransferMethodTypes.IACH,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/transfers/xfer-0722448d-7929-4bb5-a7eb-8526e8fe49e2',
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
    expected.fee.category = 'USER';
    expected.fee.destinationCountry = 'USA';
    expected.fee.destinationCurrency = 'USD';
    expected.fee.distribution = 'System.Object[]';
    expected.fee.source = 'TRANSACTION';
    expected.fee.totalAmount = '15.5';
    expected.fee.transactionAmount = '14';
    expected.fee.type = 'BANK_TRANSFER';
    expected.fee.valueAmount = '1.5';
    expected.fee.valueType = 'STATIC';
    expected['destinationFormattedAmount'] = '$14.00 USD';
    expected['amount'] = '14';
    expected['formattedAmount'] = '$14.00 USD';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Create Transfer Quote1', async () => {
    const response = await makeApiCall(
      () => controller.createTransferQuote(undefined)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransferResult = {
      token: 'xfer-0722428d-7929-4bb5-a7eb-8526e8fe49e2',
      clientTransferId: 'af1d26c4-07d8-4bba-bdf6-104fda46e896',
      created: '2025-06-24T12:40:53Z',
      deliveryDetails: {
        minimumDeliveryMinutes: 4320,
        maximumDeliveryMinutes: 10080,
      },
      destinationAmount: 14,
      destinationCurrency: Currencies.USD,
      destinationToken: 'dest-80611686-e311-4acd-aeeb-224609a3b12b',
      fee: {
      },
      fxRate: {
        destinationAmount: 14,
        destinationCurrency: Currencies.USD,
        destinationFormattedAmount: '$14.00 USD',
        rate: 1,
        sourceAmount: 14,
        sourceCurrency: Currencies.USD,
        sourceFormattedAmount: '$14.00 USD',
      },
      memo: 'Bank transfer - memo',
      note: 'Bank transfer - note',
      sourceToken: 'user-65ec33d0-4518-41bb-2822-ed58c69e678e',
      status: TransferStatuses.PENDINGACCEPTANCE,
      transferLockSide: LockSideTypes.SOURCE,
      transferMethodType: TransferMethodTypes.IACH,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/transfers/xfer-0722448d-7929-4bb5-a7eb-8526e8fe49e2',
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
    expected.fee.category = 'USER';
    expected.fee.destinationCountry = 'USA';
    expected.fee.destinationCurrency = 'USD';
    expected.fee.distribution = 'System.Object[]';
    expected.fee.source = 'TRANSACTION';
    expected.fee.totalAmount = '15.5';
    expected.fee.transactionAmount = '14';
    expected.fee.type = 'BANK_TRANSFER';
    expected.fee.valueAmount = '1.5';
    expected.fee.valueType = 'STATIC';
    expected['destinationFormattedAmount'] = '$14.00 USD';
    expected['amount'] = '14';
    expected['formattedAmount'] = '$14.00 USD';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retrieve Transfer', async () => {
    const transferToken = 'xfer-0fac4aa8-43ac-447e-95f9-827f908a82ff';

    const response = await makeApiCall(
      () => controller.retrieveTransfer(transferToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransferResult = {
      token: 'xfer-0722428d-7929-4bb5-a7eb-8526e8fe49e2',
      clientTransferId: 'af1d26c4-07d8-4bba-bdf6-104fda46e896',
      created: '2025-06-24T12:40:53Z',
      deliveryDetails: {
        minimumDeliveryMinutes: 4320,
        maximumDeliveryMinutes: 10080,
      },
      destinationAmount: 14,
      destinationCurrency: Currencies.USD,
      destinationToken: 'dest-80611686-e311-4acd-aeeb-224609a3b12b',
      fee: {
      },
      fxRate: {
        destinationAmount: 14,
        destinationCurrency: Currencies.USD,
        destinationFormattedAmount: '$14.00 USD',
        rate: 1,
        sourceAmount: 14,
        sourceCurrency: Currencies.USD,
        sourceFormattedAmount: '$14.00 USD',
      },
      memo: 'Bank transfer - memo',
      note: 'Bank transfer - note',
      sourceToken: 'user-65ec33d0-4518-41bb-2822-ed58c69e678e',
      status: TransferStatuses.PENDINGACCEPTANCE,
      transferLockSide: LockSideTypes.SOURCE,
      transferMethodType: TransferMethodTypes.IACH,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/transfers/xfer-0722448d-7929-4bb5-a7eb-8526e8fe49e2',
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
    expected.fee.category = 'USER';
    expected.fee.destinationCountry = 'USA';
    expected.fee.destinationCurrency = 'USD';
    expected.fee.distribution = 'System.Object[]';
    expected.fee.source = 'TRANSACTION';
    expected.fee.totalAmount = '15.5';
    expected.fee.transactionAmount = '14';
    expected.fee.type = 'BANK_TRANSFER';
    expected.fee.valueAmount = '1.5';
    expected.fee.valueType = 'STATIC';
    expected['destinationFormattedAmount'] = '$14.00 USD';
    expected['amount'] = '14';
    expected['formattedAmount'] = '$14.00 USD';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Accept Transfer Quote', async () => {
    const transferToken = 'xfer-0fac4aa8-43ac-447e-95f9-827f908a82ff';

    const response = await makeApiCall(
      () => controller.acceptTransferQuote(transferToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransferResult = {
      token: 'xfer-0722428d-7929-4bb5-a7eb-8526e8fe49e2',
      clientTransferId: 'af1d26c4-07d8-4bba-bdf6-104fda46e896',
      created: '2025-06-24T12:40:53Z',
      deliveryDetails: {
        minimumDeliveryMinutes: 4320,
        maximumDeliveryMinutes: 10080,
      },
      destinationAmount: 14,
      destinationCurrency: Currencies.USD,
      destinationToken: 'dest-80611686-e311-4acd-aeeb-224609a3b12b',
      fee: {
      },
      fxRate: {
        destinationAmount: 14,
        destinationCurrency: Currencies.USD,
        destinationFormattedAmount: '$14.00 USD',
        rate: 1,
        sourceAmount: 14,
        sourceCurrency: Currencies.USD,
        sourceFormattedAmount: '$14.00 USD',
      },
      memo: 'Bank transfer - memo',
      note: 'Bank transfer - note',
      sourceToken: 'user-65ec33d0-4518-41bb-2822-ed58c69e678e',
      status: TransferStatuses.PENDINGACCEPTANCE,
      transferLockSide: LockSideTypes.SOURCE,
      transferMethodType: TransferMethodTypes.IACH,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/transfers/xfer-0722448d-7929-4bb5-a7eb-8526e8fe49e2',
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
    expected.fee.category = 'USER';
    expected.fee.destinationCountry = 'USA';
    expected.fee.destinationCurrency = 'USD';
    expected.fee.distribution = 'System.Object[]';
    expected.fee.source = 'TRANSACTION';
    expected.fee.totalAmount = '15.5';
    expected.fee.transactionAmount = '14';
    expected.fee.type = 'BANK_TRANSFER';
    expected.fee.valueAmount = '1.5';
    expected.fee.valueType = 'STATIC';
    expected['destinationFormattedAmount'] = '$14.00 USD';
    expected['amount'] = '14';
    expected['formattedAmount'] = '$14.00 USD';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Accept Transfer Quote1', async () => {
    const transferToken = 'xfer-0fac4aa8-43ac-447e-95f9-827f908a82ff';

    const response = await makeApiCall(
      () => controller.acceptTransferQuote(transferToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransferResult = {
      token: 'xfer-0722428d-7929-4bb5-a7eb-8526e8fe49e2',
      clientTransferId: 'af1d26c4-07d8-4bba-bdf6-104fda46e896',
      created: '2025-06-24T12:40:53Z',
      deliveryDetails: {
        minimumDeliveryMinutes: 4320,
        maximumDeliveryMinutes: 10080,
      },
      destinationAmount: 14,
      destinationCurrency: Currencies.USD,
      destinationToken: 'dest-80611686-e311-4acd-aeeb-224609a3b12b',
      fee: {
      },
      fxRate: {
        destinationAmount: 14,
        destinationCurrency: Currencies.USD,
        destinationFormattedAmount: '$14.00 USD',
        rate: 1,
        sourceAmount: 14,
        sourceCurrency: Currencies.USD,
        sourceFormattedAmount: '$14.00 USD',
      },
      memo: 'Bank transfer - memo',
      note: 'Bank transfer - note',
      sourceToken: 'user-65ec33d0-4518-41bb-2822-ed58c69e678e',
      status: TransferStatuses.PENDINGACCEPTANCE,
      transferLockSide: LockSideTypes.SOURCE,
      transferMethodType: TransferMethodTypes.IACH,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/transfers/xfer-0722448d-7929-4bb5-a7eb-8526e8fe49e2',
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
    expected.fee.category = 'USER';
    expected.fee.destinationCountry = 'USA';
    expected.fee.destinationCurrency = 'USD';
    expected.fee.distribution = 'System.Object[]';
    expected.fee.source = 'TRANSACTION';
    expected.fee.totalAmount = '15.5';
    expected.fee.transactionAmount = '14';
    expected.fee.type = 'BANK_TRANSFER';
    expected.fee.valueAmount = '1.5';
    expected.fee.valueType = 'STATIC';
    expected['destinationFormattedAmount'] = '$14.00 USD';
    expected['amount'] = '14';
    expected['formattedAmount'] = '$14.00 USD';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Cancel Transfer Quote', async () => {
    const transferToken = 'xfer-0fac4aa8-43ac-447e-95f9-827f908a82ff';

    const response = await makeApiCall(
      () => controller.cancelTransferQuote(transferToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransferResult = {
      token: 'xfer-0722428d-7929-4bb5-a7eb-8526e8fe49e2',
      clientTransferId: 'af1d26c4-07d8-4bba-bdf6-104fda46e896',
      created: '2025-06-24T12:40:53Z',
      deliveryDetails: {
        minimumDeliveryMinutes: 4320,
        maximumDeliveryMinutes: 10080,
      },
      destinationAmount: 14,
      destinationCurrency: Currencies.USD,
      destinationToken: 'dest-80611686-e311-4acd-aeeb-224609a3b12b',
      fee: {
      },
      fxRate: {
        destinationAmount: 14,
        destinationCurrency: Currencies.USD,
        destinationFormattedAmount: '$14.00 USD',
        rate: 1,
        sourceAmount: 14,
        sourceCurrency: Currencies.USD,
        sourceFormattedAmount: '$14.00 USD',
      },
      memo: 'Bank transfer - memo',
      note: 'Bank transfer - note',
      sourceToken: 'user-65ec33d0-4518-41bb-2822-ed58c69e678e',
      status: TransferStatuses.PENDINGACCEPTANCE,
      transferLockSide: LockSideTypes.SOURCE,
      transferMethodType: TransferMethodTypes.IACH,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/transfers/xfer-0722448d-7929-4bb5-a7eb-8526e8fe49e2',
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
    expected.fee.category = 'USER';
    expected.fee.destinationCountry = 'USA';
    expected.fee.destinationCurrency = 'USD';
    expected.fee.distribution = 'System.Object[]';
    expected.fee.source = 'TRANSACTION';
    expected.fee.totalAmount = '15.5';
    expected.fee.transactionAmount = '14';
    expected.fee.type = 'BANK_TRANSFER';
    expected.fee.valueAmount = '1.5';
    expected.fee.valueType = 'STATIC';
    expected['destinationFormattedAmount'] = '$14.00 USD';
    expected['amount'] = '14';
    expected['formattedAmount'] = '$14.00 USD';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test List User Transfers', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listUserTransfers(
        userToken,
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

    const expected: TransferListResult = {
      payload: [
        {
          token: 'xfer-337b4c59-821d-4bac-a1dd-c9d7c15e41e8',
          clientTransferId: '1066ab05-84d0-453f-a827-1bd3b2ad9e3d',
          created: '2025-06-23T19:17:22Z',
          deliveryDetails: {
            minimumDeliveryMinutes: 4320,
            maximumDeliveryMinutes: 10080,
          },
          destinationAmount: -14,
          destinationCurrency: Currencies.USD,
          destinationToken: 'dest-80611686-e311-4acd-aeeb-244609a3b12b',
          fee: {
          },
          fxRate: {
            destinationAmount: -14,
            destinationCurrency: Currencies.USD,
            destinationFormattedAmount: '($14.00) USD',
            rate: 1,
            sourceAmount: -14,
            sourceCurrency: Currencies.USD,
            sourceFormattedAmount: '($14.00) USD',
          },
          memo: 'Bank transfer - memo',
          note: 'Bank transfer - note',
          sourceToken: 'user-65ec33d0-4518-41bb-8822-ed58c69e678e',
          status: TransferStatuses.ACCEPTED,
          receiptToken: 'rcpt-337b4c59-821d-4bac-a1dd-c9d7c15e41e8',
          transferLockSide: LockSideTypes.SOURCE,
          transferMethodType: TransferMethodTypes.IACH,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-65ec33d0-4518-41bb-8822-ed58c69e678e/transfers/xfer-337b4c59-821d-4bac-a1dd-c9d7c15e41e8',
              params: {
                rel: 'self',
              },
            }
          ],
        }
      ],
      meta: {
        pageNo: '1',
        pageSize: '2',
        pageCount: '1',
        recordCount: '1',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-65ec33d0-4518-41bb-8822-ed58c69e678e/transfers?page=1&language=en-US&filter=%27transfertype%27=%27BANK_TRANSFER%27&pageSize=2',
          params: {
            rel: 'self',
          },
        }
      ],
    };
    (expected.payload ?? [])[0].fee.category = 'USER';
    (expected.payload ?? [])[0].fee.destinationCountry = 'USA';
    (expected.payload ?? [])[0].fee.destinationCurrency = 'USD';
    (expected.payload ?? [])[0].fee.distribution = 'System.Object[]';
    (expected.payload ?? [])[0].fee.source = 'TRANSACTION';
    (expected.payload ?? [])[0].fee.totalAmount = '-12.5';
    (expected.payload ?? [])[0].fee.transactionAmount = '-14';
    (expected.payload ?? [])[0].fee.type = 'BANK_TRANSFER';
    (expected.payload ?? [])[0].fee.valueAmount = '1.5';
    (expected.payload ?? [])[0].fee.valueType = 'STATIC';
    (expected.payload ?? [])[0].destinationFormattedAmount = '($14.00) USD';
    (expected.payload ?? [])[0].amount = '-14';
    (expected.payload ?? [])[0].formattedAmount = '($14.00) USD';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retrieve User Transfer', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const transferToken = 'xfer-bf34989d-0b13-47ee-bd51-b96b0ecbe866';

    const response = await makeApiCall(
      () => controller.retrieveUserTransfer(userToken, transferToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: TransferResult = {
      token: 'xfer-0722428d-7929-4bb5-a7eb-8526e8fe49e2',
      clientTransferId: 'af1d26c4-07d8-4bba-bdf6-104fda46e896',
      created: '2025-06-24T12:40:53Z',
      deliveryDetails: {
        minimumDeliveryMinutes: 4320,
        maximumDeliveryMinutes: 10080,
      },
      destinationAmount: 14,
      destinationCurrency: Currencies.USD,
      destinationToken: 'dest-80611686-e311-4acd-aeeb-224609a3b12b',
      fee: {
      },
      fxRate: {
        destinationAmount: 14,
        destinationCurrency: Currencies.USD,
        destinationFormattedAmount: '$14.00 USD',
        rate: 1,
        sourceAmount: 14,
        sourceCurrency: Currencies.USD,
        sourceFormattedAmount: '$14.00 USD',
      },
      memo: 'Bank transfer - memo',
      note: 'Bank transfer - note',
      sourceToken: 'user-65ec33d0-4518-41bb-2822-ed58c69e678e',
      status: TransferStatuses.PENDINGACCEPTANCE,
      transferLockSide: LockSideTypes.SOURCE,
      transferMethodType: TransferMethodTypes.IACH,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/transfers/xfer-0722448d-7929-4bb5-a7eb-8526e8fe49e2',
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
    expected.fee.category = 'USER';
    expected.fee.destinationCountry = 'USA';
    expected.fee.destinationCurrency = 'USD';
    expected.fee.distribution = 'System.Object[]';
    expected.fee.source = 'TRANSACTION';
    expected.fee.totalAmount = '15.5';
    expected.fee.transactionAmount = '14';
    expected.fee.type = 'BANK_TRANSFER';
    expected.fee.valueAmount = '1.5';
    expected.fee.valueType = 'STATIC';
    expected['destinationFormattedAmount'] = '$14.00 USD';
    expected['amount'] = '14';
    expected['formattedAmount'] = '$14.00 USD';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
