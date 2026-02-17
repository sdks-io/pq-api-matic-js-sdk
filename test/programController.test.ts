/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  BankTypes,
  Currencies,
  Languages,
  ProgramController,
  ProgramListResult,
  ProgramResult,
  ProgramTypes,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('ProgramController', () => {
  let controller : ProgramController;

  beforeAll(() => {
    controller = new ProgramController(testClient);
  });

  it('should Test List Programs', async () => {
    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listPrograms(page, pageSize, filter, sort, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ProgramListResult = {
      payload: [
        {
          token: 'prog-0146a716-4055-2598-ce14-df5ece519a98',
          currency: Currencies.USD,
          bank: BankTypes.PATHWARD,
          type: ProgramTypes.COMMERCIAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-0146a716-4055-2598-ce14-df5ece519a98',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'prog-dbfe1489-f3ba-3f5a-6904-9b9ad91ceaf6',
          currency: Currencies.MXN,
          bank: BankTypes.PATHWARD,
          type: ProgramTypes.COMMERCIAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-dbfe1489-f3ba-3f5a-6904-9b9ad91ceaf6',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'prog-8a9e37bf-d9a9-a40a-96c4-e286d1fa8fc5',
          currency: Currencies.USD,
          bank: BankTypes.PATHWARD,
          type: ProgramTypes.COMMERCIAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-8a9e37bf-d9a9-a40a-96c4-e286d1fa8fc5',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'prog-76f58bb0-c8ae-d0fa-d1e4-15143ffb53fa',
          currency: Currencies.EUR,
          bank: BankTypes.PPS,
          type: ProgramTypes.COMMERCIAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-76f58bb0-c8ae-d0fa-d1e4-15143ffb53fa',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'prog-bbde39a9-04ca-1c0a-5d74-758a4ad47b84',
          currency: Currencies.GBP,
          bank: BankTypes.PPS,
          type: ProgramTypes.COMMERCIAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-bbde39a9-04ca-1c0a-5d74-758a4ad47b84',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'prog-8136128b-3f5b-2f69-15a4-f25592ebce51',
          currency: Currencies.MXN,
          bank: BankTypes.PATHWARD,
          type: ProgramTypes.COMMERCIAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-8136128b-3f5b-2f69-15a4-f25592ebce51',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'prog-42469a3e-15c8-11f8-02a4-1053f176700e',
          currency: Currencies.EUR,
          bank: BankTypes.PATHWARD,
          type: ProgramTypes.COMMERCIAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-42469a3e-15c8-11f8-02a4-1053f176700e',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'prog-f8725c56-b289-8f4b-1f94-cd27f2963cbf',
          currency: Currencies.HKD,
          bank: BankTypes.PATHWARD,
          type: ProgramTypes.COMMERCIAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-f8725c56-b289-8f4b-1f94-cd27f2963cbf',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'prog-95753dc7-0b4a-65a9-7bd4-6504b6774cb9',
          currency: Currencies.USD,
          bank: BankTypes.MCB,
          type: ProgramTypes.CONSUMERGPR,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-95753dc7-0b4a-65a9-7bd4-6504b6774cb9',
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
          href: 'https://api.sandbox.payquicker.io/api/v2/programs',
          params: {
            rel: 'self',
          },
        }
      ],
    };
    (expected.payload ?? [])[0].electricWallets = 'System.Object[]';
    (expected.payload ?? [])[1].electricWallets = 'System.Object[]';
    (expected.payload ?? [])[2].electricWallets = 'System.Object[]';
    (expected.payload ?? [])[3].electricWallets = 'System.Object[]';
    (expected.payload ?? [])[4].electricWallets = 'System.Object[]';
    (expected.payload ?? [])[5].electricWallets = 'System.Object[]';
    (expected.payload ?? [])[6].electricWallets = 'System.Object[]';
    (expected.payload ?? [])[7].electricWallets = 'System.Object[]';
    (expected.payload ?? [])[8].electricWallets = 'System.Object[]';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retrieve Program', async () => {
    const programToken = 'prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.retrieveProgram(programToken, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: ProgramResult = {
      token: 'prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb',
      currency: Currencies.USD,
      bank: BankTypes.MCB,
      type: ProgramTypes.CONSUMERGPR,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb',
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
    expected['electricWallets'] = 'System.Object[]';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
