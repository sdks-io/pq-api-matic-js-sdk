/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  AuthorizationListResult,
  BankAccountFields,
  CardNetworks,
  Countries,
  Currencies,
  Languages,
  OrderPrepaidCard,
  PrepaidCardAuthorizations,
  PrepaidCardCapabilities,
  PrepaidCardListResult,
  PrepaidCardReplacementReasons,
  PrepaidCardResult,
  PrepaidCardsController,
  PrepaidCardStatuses,
  ReceiptStatuses,
  ReplacePrepaidCard,
  Signs,
  UpdatePrepaidCard,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('PrepaidCardsController', () => {
  let controller : PrepaidCardsController;

  beforeAll(() => {
    controller = new PrepaidCardsController(testClient);
  });

  it('should Test List Prepaid Cards', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listPrepaidCards(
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

    const expected: PrepaidCardListResult = {
      payload: [
        {
          token: 'dest-b61bc870-8ab8-4870-a209-6398b60269d5',
          cardNetwork: CardNetworks.VISA,
          cardNumber: '483318******3940',
          cardPackage: '712940',
          country: Countries.US,
          createdOn: '2022-04-20T18:43:15Z',
          currency: Currencies.USD,
          cvv: '***',
          expires: '04/2025',
          status: PrepaidCardStatuses.PENDINGACTIVATION,
          bankInDetails: [
            {
              key: BankAccountFields.BANKACHABA,
              value: '026014892',
            },
            {
              key: BankAccountFields.BANKBBAN,
              value: '8037390305203',
            }
          ],
          capabilities: [
            PrepaidCardCapabilities.BANKIN,
            PrepaidCardCapabilities.SETPIN,
            PrepaidCardCapabilities.APPLEPAY,
            PrepaidCardCapabilities.GOOGLEPAY,
            PrepaidCardCapabilities.SAMSUNGPAY
          ],
          userToken: 'user-2bbfc967-d12e-4647-a887-d905172fb4bc',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/prepaid-cards/dest-b61bc870-8ab8-4870-a209-6398b60269d5',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'dest-9a8f1dc9-5e59-4ce5-a919-fc586d85d6e5',
          cardNetwork: CardNetworks.VISA,
          cardNumber: '483318******4628',
          cardPackage: '712940',
          country: Countries.US,
          createdOn: '2022-04-20T18:42:47Z',
          currency: Currencies.USD,
          cvv: '***',
          expires: '06/2025',
          status: PrepaidCardStatuses.CLOSEDLOSTSTOLENDAMAGED,
          capabilities: [
            PrepaidCardCapabilities.BANKIN,
            PrepaidCardCapabilities.SETPIN,
            PrepaidCardCapabilities.APPLEPAY,
            PrepaidCardCapabilities.GOOGLEPAY,
            PrepaidCardCapabilities.SAMSUNGPAY
          ],
          userToken: 'user-2bbfc967-d12e-4647-a887-d905172fb4bc',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/prepaid-cards/dest-9a8f1dc9-5e59-4ce5-a919-fc586d85d6e5',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'dest-d9c6edab-ddec-4941-b980-f33cfe2f9f6b',
          cardNetwork: CardNetworks.VISA,
          cardNumber: '483318******1805',
          cardPackage: '712940',
          country: Countries.US,
          createdOn: '2022-04-20T18:36:16Z',
          currency: Currencies.USD,
          cvv: '***',
          expires: '10/2025',
          status: PrepaidCardStatuses.CLOSEDLOSTSTOLENDAMAGED,
          capabilities: [
            PrepaidCardCapabilities.BANKIN,
            PrepaidCardCapabilities.SETPIN,
            PrepaidCardCapabilities.APPLEPAY,
            PrepaidCardCapabilities.GOOGLEPAY,
            PrepaidCardCapabilities.SAMSUNGPAY
          ],
          userToken: 'user-2bbfc967-d12e-4647-a887-d905172fb4bc',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/prepaid-cards/dest-d9c6edab-ddec-4941-b980-f33cfe2f9f6b',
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
        pageCount: '1',
        recordCount: '3',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/prepaid-cards',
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

  it('should Test Order Prepaid Card', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const body: OrderPrepaidCard = {
      cardPackage: '712940',
      programToken: 'prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb',
    };

    const response = await makeApiCall(
      () => controller.orderPrepaidCard(userToken, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PrepaidCardResult = {
      token: 'dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
      cardNetwork: CardNetworks.VISA,
      cardNumber: '483318******2127',
      cardPackage: '712940',
      country: Countries.US,
      createdOn: '2022-05-06T18:14:52Z',
      currency: Currencies.USD,
      cvv: '***',
      expires: '06/2025',
      status: PrepaidCardStatuses.PENDINGACTIVATION,
      bankInDetails: [
        {
          key: BankAccountFields.BANKACHABA,
          value: '026014892',
        },
        {
          key: BankAccountFields.BANKBBAN,
          value: '8037390853101',
        }
      ],
      capabilities: [
        PrepaidCardCapabilities.BANKIN,
        PrepaidCardCapabilities.SETPIN,
        PrepaidCardCapabilities.APPLEPAY,
        PrepaidCardCapabilities.GOOGLEPAY,
        PrepaidCardCapabilities.SAMSUNGPAY
      ],
      userToken: 'user-ae92315b-6190-4e56-bdf5-c0189ac420a1',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/prepaid-cards/dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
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

  it('should Test Order Prepaid Card1', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const body: OrderPrepaidCard = {
      cardPackage: '712940',
      programToken: 'prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb',
    };

    const response = await makeApiCall(
      () => controller.orderPrepaidCard(userToken, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PrepaidCardResult = {
      token: 'dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
      cardNetwork: CardNetworks.VISA,
      cardNumber: '483318******2127',
      cardPackage: '712940',
      country: Countries.US,
      createdOn: '2022-05-06T18:14:52Z',
      currency: Currencies.USD,
      cvv: '***',
      expires: '06/2025',
      status: PrepaidCardStatuses.PENDINGACTIVATION,
      bankInDetails: [
        {
          key: BankAccountFields.BANKACHABA,
          value: '026014892',
        },
        {
          key: BankAccountFields.BANKBBAN,
          value: '8037390853101',
        }
      ],
      capabilities: [
        PrepaidCardCapabilities.BANKIN,
        PrepaidCardCapabilities.SETPIN,
        PrepaidCardCapabilities.APPLEPAY,
        PrepaidCardCapabilities.GOOGLEPAY,
        PrepaidCardCapabilities.SAMSUNGPAY
      ],
      userToken: 'user-ae92315b-6190-4e56-bdf5-c0189ac420a1',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/prepaid-cards/dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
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

  it('should Test Replace Prepaid Card', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const body: ReplacePrepaidCard = {
      cardPackage: '23654',
      cardReplacementReason: PrepaidCardReplacementReasons.LOST,
    };

    const response = await makeApiCall(
      () => controller.replacePrepaidCard(userToken, destinationToken, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PrepaidCardResult = {
      token: 'dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
      cardNetwork: CardNetworks.VISA,
      cardNumber: '483318******2127',
      cardPackage: '712940',
      country: Countries.US,
      createdOn: '2022-05-06T18:14:52Z',
      currency: Currencies.USD,
      cvv: '***',
      expires: '06/2025',
      status: PrepaidCardStatuses.PENDINGACTIVATION,
      bankInDetails: [
        {
          key: BankAccountFields.BANKACHABA,
          value: '026014892',
        },
        {
          key: BankAccountFields.BANKBBAN,
          value: '8037390853101',
        }
      ],
      capabilities: [
        PrepaidCardCapabilities.BANKIN,
        PrepaidCardCapabilities.SETPIN,
        PrepaidCardCapabilities.APPLEPAY,
        PrepaidCardCapabilities.GOOGLEPAY,
        PrepaidCardCapabilities.SAMSUNGPAY
      ],
      userToken: 'user-ae92315b-6190-4e56-bdf5-c0189ac420a1',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/prepaid-cards/dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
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

  it('should Test Replace Prepaid Card1', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const body: ReplacePrepaidCard = {
      cardPackage: '23654',
      cardReplacementReason: PrepaidCardReplacementReasons.LOST,
    };

    const response = await makeApiCall(
      () => controller.replacePrepaidCard(userToken, destinationToken, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PrepaidCardResult = {
      token: 'dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
      cardNetwork: CardNetworks.VISA,
      cardNumber: '483318******2127',
      cardPackage: '712940',
      country: Countries.US,
      createdOn: '2022-05-06T18:14:52Z',
      currency: Currencies.USD,
      cvv: '***',
      expires: '06/2025',
      status: PrepaidCardStatuses.PENDINGACTIVATION,
      bankInDetails: [
        {
          key: BankAccountFields.BANKACHABA,
          value: '026014892',
        },
        {
          key: BankAccountFields.BANKBBAN,
          value: '8037390853101',
        }
      ],
      capabilities: [
        PrepaidCardCapabilities.BANKIN,
        PrepaidCardCapabilities.SETPIN,
        PrepaidCardCapabilities.APPLEPAY,
        PrepaidCardCapabilities.GOOGLEPAY,
        PrepaidCardCapabilities.SAMSUNGPAY
      ],
      userToken: 'user-ae92315b-6190-4e56-bdf5-c0189ac420a1',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/prepaid-cards/dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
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

  it('should Test Retrieve Prepaid Card', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const response = await makeApiCall(
      () => controller.retrievePrepaidCard(userToken, destinationToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PrepaidCardResult = {
      token: 'dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
      cardNetwork: CardNetworks.VISA,
      cardNumber: '483318******2127',
      cardPackage: '712940',
      country: Countries.US,
      createdOn: '2022-05-06T18:14:52Z',
      currency: Currencies.USD,
      cvv: '***',
      expires: '06/2025',
      status: PrepaidCardStatuses.PENDINGACTIVATION,
      bankInDetails: [
        {
          key: BankAccountFields.BANKACHABA,
          value: '026014892',
        },
        {
          key: BankAccountFields.BANKBBAN,
          value: '8037390853101',
        }
      ],
      capabilities: [
        PrepaidCardCapabilities.BANKIN,
        PrepaidCardCapabilities.SETPIN,
        PrepaidCardCapabilities.APPLEPAY,
        PrepaidCardCapabilities.GOOGLEPAY,
        PrepaidCardCapabilities.SAMSUNGPAY
      ],
      userToken: 'user-ae92315b-6190-4e56-bdf5-c0189ac420a1',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/prepaid-cards/dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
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

  it('should Test Update Prepaid Card', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const body: UpdatePrepaidCard = {
      cardPackage: '',
      status: PrepaidCardStatuses.QUEUED,
    };

    const response = await makeApiCall(
      () => controller.updatePrepaidCard(userToken, destinationToken, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: PrepaidCardResult = {
      token: 'dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
      cardNetwork: CardNetworks.VISA,
      cardNumber: '483318******2127',
      cardPackage: '712940',
      country: Countries.US,
      createdOn: '2022-05-06T18:14:52Z',
      currency: Currencies.USD,
      cvv: '***',
      expires: '06/2025',
      status: PrepaidCardStatuses.PENDINGACTIVATION,
      bankInDetails: [
        {
          key: BankAccountFields.BANKACHABA,
          value: '026014892',
        },
        {
          key: BankAccountFields.BANKBBAN,
          value: '8037390853101',
        }
      ],
      capabilities: [
        PrepaidCardCapabilities.BANKIN,
        PrepaidCardCapabilities.SETPIN,
        PrepaidCardCapabilities.APPLEPAY,
        PrepaidCardCapabilities.GOOGLEPAY,
        PrepaidCardCapabilities.SAMSUNGPAY
      ],
      userToken: 'user-ae92315b-6190-4e56-bdf5-c0189ac420a1',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/prepaid-cards/dest-fcd31b51-0968-4537-8722-f486bdd5cd74',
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

  it('should Test List Card Authorizations', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const response = await makeApiCall(
      () => controller.listCardAuthorizations(userToken, destinationToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: AuthorizationListResult = {
      payload: [
        {
          type: PrepaidCardAuthorizations.UNSETTLEDAUTHORIZATION,
          createdOn: '2022-05-04T13:22:53Z',
          sign: Signs.DEBIT,
          sourceToken: 'dest-8e35fc1b-82f4-4bf5-93d1-27f71a192bc2',
          amount: -35,
          currency: Currencies.USD,
          status: ReceiptStatuses.UNSETTLED,
          descriptions: [
            {
              language: Languages.EnUS,
              translation: 'Completed Bank Transfer Request',
            }
          ],
          authDate: '2022-05-04T13:22:53Z',
          reference: 'CC008AB44895',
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
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-cf6244d7-f6b8-4625-906a-9f21fc8c774b/prepaid-cards/dest-8e35fc1b-82f4-4bf5-93d1-27f71a192bc2/authorizations',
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
});
