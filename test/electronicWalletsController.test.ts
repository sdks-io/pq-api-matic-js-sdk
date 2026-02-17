/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  Countries,
  CreateOrUpdateElectronicWallet,
  Currencies,
  ElectronicWalletFields,
  ElectronicWalletListResult,
  ElectronicWalletRequirementListResult,
  ElectronicWalletResult,
  ElectronicWalletsController,
  ElectronicWalletStatuses,
  ElectronicWalletTypes,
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

describe('ElectronicWalletsController', () => {
  let controller : ElectronicWalletsController;

  beforeAll(() => {
    controller = new ElectronicWalletsController(testClient);
  });

  it('should Test List Electronic Wallets', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listElectronicWallets(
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

    const expected: ElectronicWalletListResult = {
      payload: [
        {
          token: 'dest-969daa60-c743-4e4f-8609-559874f26d6c',
          type: ElectronicWalletTypes.TIGOMONEY,
          electronicWalletCountry: Countries.SV,
          electronicWalletCurrency: Currencies.USD,
          createdOn: '2022-05-20T15:48:54Z',
          fields: [
            {
              key: ElectronicWalletFields.ACCOUNTNUMBER,
              value: '012345678',
            },
            {
              key: ElectronicWalletFields.GOVERNMENTID,
              value: '012345678',
            }
          ],
          status: ElectronicWalletStatuses.VERIFIED,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/electronic-wallets/dest-969daa60-c743-4e4f-8609-559874f26d6c',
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
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/electronic-wallets?page=1&pageSize=5&language=en-US',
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

  it('should Test Create Electronic Wallet', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const body: CreateOrUpdateElectronicWallet = {
      type: ElectronicWalletTypes.TIGOMONEY,
      electronicWalletCountry: Countries.SV,
      electronicWalletCurrency: Currencies.USD,
      fields: [
        {
          key: ElectronicWalletFields.ACCOUNTNUMBER,
          value: '012345678',
        },
        {
          key: ElectronicWalletFields.GOVERNMENTID,
          value: '012345678',
        }
      ],
    };

    const response = await makeApiCall(
      () => controller.createElectronicWallet(userToken, body)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ElectronicWalletResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      type: ElectronicWalletTypes.TIGOMONEY,
      electronicWalletCountry: Countries.SV,
      electronicWalletCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      fields: [
        {
          key: ElectronicWalletFields.ACCOUNTNUMBER,
          value: '012345678',
        },
        {
          key: ElectronicWalletFields.GOVERNMENTID,
          value: '012345678',
        }
      ],
      status: ElectronicWalletStatuses.VERIFIED,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/electronic-wallets/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Create Electronic Wallet1', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const body: CreateOrUpdateElectronicWallet = {
      type: ElectronicWalletTypes.TIGOMONEY,
      electronicWalletCountry: Countries.SV,
      electronicWalletCurrency: Currencies.USD,
      fields: [
        {
          key: ElectronicWalletFields.ACCOUNTNUMBER,
          value: '012345678',
        },
        {
          key: ElectronicWalletFields.GOVERNMENTID,
          value: '012345678',
        }
      ],
    };

    const response = await makeApiCall(
      () => controller.createElectronicWallet(userToken, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ElectronicWalletResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      type: ElectronicWalletTypes.TIGOMONEY,
      electronicWalletCountry: Countries.SV,
      electronicWalletCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      fields: [
        {
          key: ElectronicWalletFields.ACCOUNTNUMBER,
          value: '012345678',
        },
        {
          key: ElectronicWalletFields.GOVERNMENTID,
          value: '012345678',
        }
      ],
      status: ElectronicWalletStatuses.VERIFIED,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/electronic-wallets/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Retrieve Creation Requirements', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const electronicWalletType = ElectronicWalletTypes.TIGOMONEY;

    const country = Countries.US;

    const currency = Currencies.USD;

    const response = await makeApiCall(
      () => controller.retrieveCreationRequirements(
        userToken,
        electronicWalletType,
        country,
        currency
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ElectronicWalletRequirementListResult = {
      payload: [
        {
          electronicWalletType: ElectronicWalletTypes.TIGOMONEY,
          electronicWalletCountry: Countries.SV,
          electronicWalletCurrency: Currencies.USD,
          requirements: [
            {
              format: {
                example: '012345678',
                legend: [
                  {
                    key: '012345678',
                    descriptions: [
                      {
                        language: Languages.EnUS,
                        translation: 'Example Account Number',
                      },
                      {
                        language: Languages.ItIT,
                        translation: 'Esempio Numero del conto',
                      }
                    ],
                  }
                ],
              },
              requirement: ElectronicWalletFields.ACCOUNTNUMBER,
              description: [
                {
                  language: Languages.EnUS,
                  translation: 'Account Number',
                },
                {
                  language: Languages.ItIT,
                  translation: 'Numero del conto',
                }
              ],
              validators: [
                {
                  expression: '^[0-9]{8}$',
                  validatorType: ValidatorTypes.REGEX,
                }
              ],
            },
            {
              format: {
                example: '012345678',
                legend: [
                  {
                    key: '012345678',
                    descriptions: [
                      {
                        language: Languages.EnUS,
                        translation: 'Example Government Id',
                      },
                      {
                        language: Languages.ItIT,
                        translation: 'Esempio Carta d\'Identità',
                      }
                    ],
                  }
                ],
              },
              requirement: ElectronicWalletFields.GOVERNMENTID,
              description: [
                {
                  language: Languages.EnUS,
                  translation: 'Government Id',
                },
                {
                  language: Languages.ItIT,
                  translation: 'Carta d\'Identità',
                }
              ],
              validators: [
                {
                  expression: '^[0-9]{8}$',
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

  it('should Test Retrieve Electronic Wallet', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.retrieveElectronicWallet(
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

    const expected: ElectronicWalletResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      type: ElectronicWalletTypes.TIGOMONEY,
      electronicWalletCountry: Countries.SV,
      electronicWalletCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      fields: [
        {
          key: ElectronicWalletFields.ACCOUNTNUMBER,
          value: '012345678',
        },
        {
          key: ElectronicWalletFields.GOVERNMENTID,
          value: '012345678',
        }
      ],
      status: ElectronicWalletStatuses.VERIFIED,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/electronic-wallets/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Update Electronic Wallet', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const body: CreateOrUpdateElectronicWallet = {
      type: ElectronicWalletTypes.TIGOMONEY,
      electronicWalletCountry: Countries.SV,
      electronicWalletCurrency: Currencies.USD,
      fields: [
        {
          key: ElectronicWalletFields.ACCOUNTNUMBER,
          value: '012345678',
        },
        {
          key: ElectronicWalletFields.GOVERNMENTID,
          value: '012345678',
        }
      ],
    };

    const response = await makeApiCall(
      () => controller.updateElectronicWallet(
        userToken,
        destinationToken,
        body
      )
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ElectronicWalletResult = {
      token: 'dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
      type: ElectronicWalletTypes.TIGOMONEY,
      electronicWalletCountry: Countries.SV,
      electronicWalletCurrency: Currencies.USD,
      createdOn: '2022-05-20T15:48:54Z',
      fields: [
        {
          key: ElectronicWalletFields.ACCOUNTNUMBER,
          value: '012345678',
        },
        {
          key: ElectronicWalletFields.GOVERNMENTID,
          value: '012345678',
        }
      ],
      status: ElectronicWalletStatuses.VERIFIED,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/electronic-wallets/dest-41579f58-35dd-4f7b-9252-aa3e337a2eb4',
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

  it('should Test Delete Electronic Wallet', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const response = await makeApiCall(
      () => controller.deleteElectronicWallet(userToken, destinationToken)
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
});
