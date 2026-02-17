/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  BankAccountFields,
  BankAccountListResult,
  BankAccountOwnership,
  BankAccountRequirementListResult,
  BankAccountResult,
  BankAccountsController,
  BankAccountStatuses,
  BankAccountTypes,
  Countries,
  CreateOrUpdateBankAccount,
  Currencies,
  Languages,
  OperationResult,
  ValidatorTypes,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('BankAccountsController', () => {
  let controller : BankAccountsController;

  beforeAll(() => {
    controller = new BankAccountsController(testClient);
  });

  it('should Test List Bank Accounts', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listBankAccounts(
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

    const expected: BankAccountListResult = {
      payload: [
        {
          token: 'dest-969daa60-c743-4e4f-8609-559874f26d6c',
          bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
          bankCountry: Countries.US,
          bankCurrency: Currencies.USD,
          createdOn: '2022-05-20T16:26:25Z',
          description: 'Official USD Testing Bank Account 2',
          fields: [
            {
              key: BankAccountFields.BANKBBAN,
              value: '****7899',
            },
            {
              key: BankAccountFields.BANKACHABA,
              value: '****5688',
            },
            {
              key: BankAccountFields.BENEFICIARYNAME,
              value: 'Harry Grady',
            },
            {
              key: BankAccountFields.BANKNAME,
              value: 'API V2 USD BANK 2',
            }
          ],
          status: BankAccountStatuses.VERIFIED,
          type: BankAccountTypes.Savings,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts/dest-969daa60-c743-4e4f-8609-559874f26d6c',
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
        pageCount: '1',
        recordCount: '1',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts?page=1&pageSize=5&language=en-US',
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

  it('should Test Create Bank Account', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const body: CreateOrUpdateBankAccount = {
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '01234567890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '012345678',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Hazel Mosciski',
        }
      ],
      type: BankAccountTypes.Savings,
    };

    const response = await makeApiCall(
      () => controller.createBankAccount(userToken, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: BankAccountResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '****7890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '****5678',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Dennis Bruen',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        }
      ],
      status: BankAccountStatuses.VERIFIED,
      type: BankAccountTypes.Savings,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Create Bank Account1', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const body: CreateOrUpdateBankAccount = {
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '01234567890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '012345678',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Hazel Mosciski',
        }
      ],
      type: BankAccountTypes.Savings,
    };

    const response = await makeApiCall(
      () => controller.createBankAccount(userToken, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: BankAccountResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '****7890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '****5678',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Dennis Bruen',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        }
      ],
      status: BankAccountStatuses.VERIFIED,
      type: BankAccountTypes.Savings,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Retrieve Bank Account', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.retrieveBankAccount(
        userToken,
        destinationToken,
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

    const expected: BankAccountResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '****7890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '****5678',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Dennis Bruen',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        }
      ],
      status: BankAccountStatuses.VERIFIED,
      type: BankAccountTypes.Savings,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Update Bank Account', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const body: CreateOrUpdateBankAccount = {
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '01234567890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '012345678',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Hazel Mosciski',
        }
      ],
      type: BankAccountTypes.Savings,
    };

    const response = await makeApiCall(
      () => controller.updateBankAccount(userToken, destinationToken, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: BankAccountResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '****7890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '****5678',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Dennis Bruen',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        }
      ],
      status: BankAccountStatuses.VERIFIED,
      type: BankAccountTypes.Savings,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Delete Bank Account', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const response = await makeApiCall(
      () => controller.deleteBankAccount(userToken, destinationToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: OperationResult = {
      result: true,
    };
    expected.meta.timezone = 'GMT';
    expected.meta.requestRef = 'request-reference-value';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retrieve Creation Requirements', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const country = Countries.US;

    const currency = Currencies.USD;

    const response = await makeApiCall(
      () => controller.retrieveCreationRequirements(
        userToken,
        country,
        currency
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: BankAccountRequirementListResult = {
      payload: [
        {
          bankCountry: Countries.IT,
          bankCurrency: Currencies.EUR,
          requirements: [
            {
              format: {
                example: 'IT43K0310412701000000820420',
                legend: [
                  {
                    key: 'IT43K0310412701000000820420',
                    descriptions: [
                      {
                        language: Languages.EnUS,
                        translation: 'Example IBAN',
                      },
                      {
                        language: Languages.ItIT,
                        translation: 'Esempio IBAN',
                      }
                    ],
                  }
                ],
              },
              requirement: BankAccountFields.BANKIBAN,
              description: [
                {
                  language: Languages.EnUS,
                  translation: 'IBAN',
                },
                {
                  language: Languages.ItIT,
                  translation: 'IBAN',
                }
              ],
              validators: [
                {
                  expression: '^IT\\\\d{2}[A-Z]\\\\d{10}[0-9A-Z]{12}$',
                  validatorType: ValidatorTypes.REGEX,
                }
              ],
            },
            {
              format: {
                example: '01234567890',
                legend: [
                  {
                    key: '01234567890',
                    descriptions: [
                      {
                        language: Languages.EnUS,
                        translation: 'Example Swift/BIC',
                      },
                      {
                        language: Languages.ItIT,
                        translation: 'Esempio Swift/BIC',
                      }
                    ],
                  }
                ],
              },
              requirement: BankAccountFields.BANKSWIFTBIC,
              description: [
                {
                  language: Languages.EnUS,
                  translation: 'Swift/BIC',
                },
                {
                  language: Languages.ItIT,
                  translation: 'Swift/BIC',
                }
              ],
              validators: [
                {
                  expression: '^[a-z0-9A-Z]{8,11}$',
                  validatorType: ValidatorTypes.REGEX,
                }
              ],
            }
          ],
        }
      ],
      links: [
        {
          href: 'string',
          params: {
            rel: 'self',
          },
        }
      ],
    };
    (expected.payload ?? [])[0].quote.formattedAmount = '$4.32 USD (USD, en-US), 0,00 â‚¬ EUR (EUR, fr-FR)';
    (expected.payload ?? [])[0].quote.amount = '4.32';
    (expected.payload ?? [])[0].quote.currency = 'USD';
    (expected.payload ?? [])[0].links = 'System.Object[]';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test List Company Bank Accounts', async () => {
    const accountToken = 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listCompanyBankAccounts(
        accountToken,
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

    const expected: BankAccountListResult = {
      payload: [
        {
          token: 'dest-969daa60-c743-4e4f-8609-559874f26d6c',
          bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
          bankCountry: Countries.US,
          bankCurrency: Currencies.USD,
          createdOn: '2022-05-20T16:26:25Z',
          description: 'Official USD Testing Bank Account 2',
          fields: [
            {
              key: BankAccountFields.BANKBBAN,
              value: '****7899',
            },
            {
              key: BankAccountFields.BANKACHABA,
              value: '****5688',
            },
            {
              key: BankAccountFields.BENEFICIARYNAME,
              value: 'Harry Grady',
            },
            {
              key: BankAccountFields.BANKNAME,
              value: 'API V2 USD BANK 2',
            }
          ],
          status: BankAccountStatuses.VERIFIED,
          type: BankAccountTypes.Savings,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts/dest-969daa60-c743-4e4f-8609-559874f26d6c',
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
        pageCount: '1',
        recordCount: '1',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts?page=1&pageSize=5&language=en-US',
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

  it('should Test Create Company Bank Account', async () => {
    const accountToken = 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860';

    const body: CreateOrUpdateBankAccount = {
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '01234567890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '012345678',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Hazel Mosciski',
        }
      ],
      type: BankAccountTypes.Savings,
    };

    const response = await makeApiCall(
      () => controller.createCompanyBankAccount(accountToken, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: BankAccountResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '****7890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '****5678',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Dennis Bruen',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        }
      ],
      status: BankAccountStatuses.VERIFIED,
      type: BankAccountTypes.Savings,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Create Company Bank Account1', async () => {
    const accountToken = 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860';

    const body: CreateOrUpdateBankAccount = {
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '01234567890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '012345678',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Hazel Mosciski',
        }
      ],
      type: BankAccountTypes.Savings,
    };

    const response = await makeApiCall(
      () => controller.createCompanyBankAccount(accountToken, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: BankAccountResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '****7890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '****5678',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Dennis Bruen',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        }
      ],
      status: BankAccountStatuses.VERIFIED,
      type: BankAccountTypes.Savings,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Retrieve Company Bank Account', async () => {
    const accountToken = 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.retrieveCompanyBankAccount(
        accountToken,
        destinationToken,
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

    const expected: BankAccountResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '****7890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '****5678',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Dennis Bruen',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        }
      ],
      status: BankAccountStatuses.VERIFIED,
      type: BankAccountTypes.Savings,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Update Company Bank Account', async () => {
    const accountToken = 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const body: CreateOrUpdateBankAccount = {
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '01234567890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '012345678',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Hazel Mosciski',
        }
      ],
      type: BankAccountTypes.Savings,
    };

    const response = await makeApiCall(
      () => controller.updateCompanyBankAccount(
        accountToken,
        destinationToken,
        body
      )
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: BankAccountResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      bankAccountOwnershipType: BankAccountOwnership.BUSINESS,
      bankCountry: Countries.US,
      bankCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      description: 'Official USD Testing Bank Account 1',
      fields: [
        {
          key: BankAccountFields.BANKBBAN,
          value: '****7890',
        },
        {
          key: BankAccountFields.BANKACHABA,
          value: '****5678',
        },
        {
          key: BankAccountFields.BENEFICIARYNAME,
          value: 'Dennis Bruen',
        },
        {
          key: BankAccountFields.BANKNAME,
          value: 'API V2 USD BANK 1',
        }
      ],
      status: BankAccountStatuses.VERIFIED,
      type: BankAccountTypes.Savings,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/bank-accounts/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Delete Company Bank Account', async () => {
    const accountToken = 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const response = await makeApiCall(
      () => controller.deleteCompanyBankAccount(accountToken, destinationToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: OperationResult = {
      result: true,
    };
    expected.meta.timezone = 'GMT';
    expected.meta.requestRef = 'request-reference-value';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retrieve Company Bank Account Creation Requirements', async () => {
    const accountToken = 'acct-3908ab5a-6ce1-474d-8b80-a63a7b147860';

    const country = Countries.US;

    const currency = Currencies.USD;

    const response = await makeApiCall(
      () => controller.retrieveCompanyBankAccountCreationRequirements(
        accountToken,
        country,
        currency
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: BankAccountRequirementListResult = {
      payload: [
        {
          bankCountry: Countries.IT,
          bankCurrency: Currencies.EUR,
          requirements: [
            {
              format: {
                example: 'IT43K0310412701000000820420',
                legend: [
                  {
                    key: 'IT43K0310412701000000820420',
                    descriptions: [
                      {
                        language: Languages.EnUS,
                        translation: 'Example IBAN',
                      },
                      {
                        language: Languages.ItIT,
                        translation: 'Esempio IBAN',
                      }
                    ],
                  }
                ],
              },
              requirement: BankAccountFields.BANKIBAN,
              description: [
                {
                  language: Languages.EnUS,
                  translation: 'IBAN',
                },
                {
                  language: Languages.ItIT,
                  translation: 'IBAN',
                }
              ],
              validators: [
                {
                  expression: '^IT\\\\d{2}[A-Z]\\\\d{10}[0-9A-Z]{12}$',
                  validatorType: ValidatorTypes.REGEX,
                }
              ],
            },
            {
              format: {
                example: '01234567890',
                legend: [
                  {
                    key: '01234567890',
                    descriptions: [
                      {
                        language: Languages.EnUS,
                        translation: 'Example Swift/BIC',
                      },
                      {
                        language: Languages.ItIT,
                        translation: 'Esempio Swift/BIC',
                      }
                    ],
                  }
                ],
              },
              requirement: BankAccountFields.BANKSWIFTBIC,
              description: [
                {
                  language: Languages.EnUS,
                  translation: 'Swift/BIC',
                },
                {
                  language: Languages.ItIT,
                  translation: 'Swift/BIC',
                }
              ],
              validators: [
                {
                  expression: '^[a-z0-9A-Z]{8,11}$',
                  validatorType: ValidatorTypes.REGEX,
                }
              ],
            }
          ],
        }
      ],
      links: [
        {
          href: 'string',
          params: {
            rel: 'self',
          },
        }
      ],
    };
    (expected.payload ?? [])[0].quote.formattedAmount = '$4.32 USD (USD, en-US), 0,00 â‚¬ EUR (EUR, fr-FR)';
    (expected.payload ?? [])[0].quote.amount = '4.32';
    (expected.payload ?? [])[0].quote.currency = 'USD';
    (expected.payload ?? [])[0].links = 'System.Object[]';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retrieve Bank Account Creation Requirements for a Prepaid Card', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const country = Countries.US;

    const currency = Currencies.USD;

    const response = await makeApiCall(
      () => controller.retrieveBankAccountCreationRequirementsForAPrepaidCard(
        userToken,
        destinationToken,
        country,
        currency
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: BankAccountRequirementListResult = {
      payload: [
        {
          bankCountry: Countries.IT,
          bankCurrency: Currencies.EUR,
          requirements: [
            {
              format: {
                example: 'IT43K0310412701000000820420',
                legend: [
                  {
                    key: 'IT43K0310412701000000820420',
                    descriptions: [
                      {
                        language: Languages.EnUS,
                        translation: 'Example IBAN',
                      },
                      {
                        language: Languages.ItIT,
                        translation: 'Esempio IBAN',
                      }
                    ],
                  }
                ],
              },
              requirement: BankAccountFields.BANKIBAN,
              description: [
                {
                  language: Languages.EnUS,
                  translation: 'IBAN',
                },
                {
                  language: Languages.ItIT,
                  translation: 'IBAN',
                }
              ],
              validators: [
                {
                  expression: '^IT\\\\d{2}[A-Z]\\\\d{10}[0-9A-Z]{12}$',
                  validatorType: ValidatorTypes.REGEX,
                }
              ],
            },
            {
              format: {
                example: '01234567890',
                legend: [
                  {
                    key: '01234567890',
                    descriptions: [
                      {
                        language: Languages.EnUS,
                        translation: 'Example Swift/BIC',
                      },
                      {
                        language: Languages.ItIT,
                        translation: 'Esempio Swift/BIC',
                      }
                    ],
                  }
                ],
              },
              requirement: BankAccountFields.BANKSWIFTBIC,
              description: [
                {
                  language: Languages.EnUS,
                  translation: 'Swift/BIC',
                },
                {
                  language: Languages.ItIT,
                  translation: 'Swift/BIC',
                }
              ],
              validators: [
                {
                  expression: '^[a-z0-9A-Z]{8,11}$',
                  validatorType: ValidatorTypes.REGEX,
                }
              ],
            }
          ],
        }
      ],
      links: [
        {
          href: 'string',
          params: {
            rel: 'self',
          },
        }
      ],
    };
    (expected.payload ?? [])[0].quote.formattedAmount = '$4.32 USD (USD, en-US), 0,00 â‚¬ EUR (EUR, fr-FR)';
    (expected.payload ?? [])[0].quote.amount = '4.32';
    (expected.payload ?? [])[0].quote.currency = 'USD';
    (expected.payload ?? [])[0].links = 'System.Object[]';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
