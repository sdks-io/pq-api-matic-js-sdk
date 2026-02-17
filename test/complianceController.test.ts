/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  ComplianceController,
  IdentityVerificationProviders,
  IdentityVerificationResultSubTypes,
  IdentityVerificationResultTypes,
  IdvCheckListResult,
  IdvCheckResult,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('ComplianceController', () => {
  let controller : ComplianceController;

  beforeAll(() => {
    controller = new ComplianceController(testClient);
  });

  it('should Test List Identity Checks', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const response = await makeApiCall(
      () => controller.listIdentityChecks(userToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: IdvCheckListResult = {
      payload: [
        {
          token: 'idvc-7e7567e0-c2db-485d-896d-45901a10baa9',
          userToken: 'user-f012bc86-4d42-415b-a8b2-be5e0b90e59a',
          idvProviderReference: 'yPV0h4o1Yw3QzdLAvA7a',
          idvResult: IdentityVerificationResultTypes.PASS,
          idvSubResult: IdentityVerificationResultSubTypes.HARD,
          idvProvider: IdentityVerificationProviders.HOOYU,
          createdOn: '2020-02-21T22:00:00Z',
          raw: '<RAW IDV processor output, for informational /debugging purposes only>',
          idvCheckType: 'NON_DOCUMENTARY',
          idvDisposition: 'FINAL',
          links: [
            {
              href: 'https://api.payquicker.io/api/v2/users/user-f012bc86-4d42-415b-a8b2-be5e0b90e59a/idv-checks/idvc-7e7567e0-c2db-485d-896d-45901a10baa9',
              params: {
                rel: 'self',
              },
            }
          ],
        }
      ],
      links: [
        {
          href: 'https://api.payquicker.io/api/v2/users/user-f012bc86-4d42-415b-a8b2-be5e0b90e59a/idv-checks',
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

  it('should Test Retrieve Identity Check', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const idvcToken = 'idvc-7e7567e0-c2db-485d-896d-45901a10baa9';

    const response = await makeApiCall(
      () => controller.retrieveIdentityCheck(userToken, idvcToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: IdvCheckResult = {
      token: 'idvc-5a04bacf-f99c-4962-8c02-d8e744c625d6',
      userToken: 'user-2bbfc967-d12e-4647-a887-d905172fb4bc',
      idvResult: IdentityVerificationResultTypes.PASS,
      idvSubResult: IdentityVerificationResultSubTypes.HARD,
      idvProvider: IdentityVerificationProviders.FISIDOLOGY,
      createdOn: '2022-04-20T17:34:50Z',
      idvCheckType: 'PII',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/idv-checks/idvc-5a04bacf-f99c-4962-8c02-d8e744c625d6',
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
    expected['idvDispostion'] = 'UNDEFINED';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
