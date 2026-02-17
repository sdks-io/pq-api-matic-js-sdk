/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  AgreementListResultJson,
  AgreementResult,
  AgreementsController,
  AgreementTypes,
  Languages,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('AgreementsController', () => {
  let controller : AgreementsController;

  beforeAll(() => {
    controller = new AgreementsController(testClient);
  });

  it('should Test List Agreements', async () => {
    const programToken = 'prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listAgreements(
        programToken,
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

    const expected: AgreementListResultJson = {
      payload: [
        {
          token: 'agmt-b33d420f-6c1b-4a93-9455-d6585552b97d',
          contentBase64: 'DQogIGZvciB5b3VyIHBsYXN0aW...KPC9ib2R5Pg0KDQo8L2h0bWw+DQo=',
          url: 'https://cdn.payquicker.io/content/Agreements/Cardholder/v1/Languages_EN_US/CardholderAgreement-Consumer-ACH-20k-MCB-USD.pdf',
          type: AgreementTypes.CARDHOLDERAGREEMENT,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb/agreements/agmt-b33d420f-6c1b-4a93-9455-d6585552b97d',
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
          href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb/agreements',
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

  it('should Test Retrieve Program Agreement', async () => {
    const programToken = 'prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb';

    const agreementToken = 'agmt-b33d420f-6c1b-4a93-9455-d6585552b97d';

    const response = await makeApiCall(
      () => controller.retrieveProgramAgreement(programToken, agreementToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: AgreementResult = {
      token: 'agmt-b33d420f-6c1b-4a93-9455-d6585552b97d',
      contentBase64: 'DQogIGZvciB5b3VyIHBsYXN0aW...KPC9ib2R5Pg0KDQo8L2h0bWw+DQo=',
      url: 'https://cdn.payquicker.io/content/Agreements/Cardholder/v1/Languages_EN_US/CardholderAgreement-Consumer-ACH-20k-MCB-USD.pdf',
      type: AgreementTypes.CARDHOLDERAGREEMENT,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/programs/prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb/agreements/agmt-b33d420f-6c1b-4a93-9455-d6585552b97d',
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

  it('should Test Accept Agreement', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const agreementToken = 'agmt-b33d420f-6c1b-4a93-9455-d6585552b97d';

    const response = await makeApiCall(
      () => controller.acceptAgreement(userToken, agreementToken)
    );

    expect(response.statusCode).toBe(200);
  });
});
