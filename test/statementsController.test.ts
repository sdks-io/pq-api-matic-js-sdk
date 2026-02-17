/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  Languages,
  StatementListResult,
  StatementResult,
  StatementsController,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('StatementsController', () => {
  let controller : StatementsController;

  beforeAll(() => {
    controller = new StatementsController(testClient);
  });

  it('should Test List Prepaid Card Statements', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listPrepaidCardStatements(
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

    const expected: StatementListResult = {
      payload: [
        {
          token: 'docu-17a0da7e-dd4a-44ab-9bc5-73554d9c4b48',
          userToken: 'user-02e4d25a-af16-4e74-8b8d-6fa45b78af72',
          prepaidCardToken: 'dest-0aeed588-494c-444a-8c76-d5df54bdc435',
          from: '2021-10-18T00:00:00Z',
          to: '2021-11-17T00:00:00Z',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-631b200f-665d-4dbe-bd01-3063c9dec97d/prepaid-cards/dest-0aeed588-494c-444a-8c76-d5df54bdc435/statements/docu-17a0da7e-dd4a-44ab-9bc5-73554d9c4b48',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'docu-b4879d40-372f-4dc5-ac85-c83b662a240e',
          userToken: 'user-02e4d25a-af16-4e74-8b8d-6fa45b78af72',
          prepaidCardToken: 'dest-0aeed588-494c-444a-8c76-d5df54bdc435',
          from: '2021-11-18T00:00:00Z',
          to: '2021-12-17T00:00:00Z',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-631b200f-665d-4dbe-bd01-3063c9dec97d/prepaid-cards/dest-0aeed588-494c-444a-8c76-d5df54bdc435/statements/docu-b4879d40-372f-4dc5-ac85-c83b662a240e',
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
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-631b200f-665d-4dbe-bd01-3063c9dec97d/prepaid-cards/dest-0aeed588-494c-444a-8c76-d5df54bdc435/statements',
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

  it('should Test Retrieve Prepaid Card Statement', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const destinationToken = 'dest-4aed86e2-4929-45bf-814d-9030aef21e79';

    const documentToken = 'docu-6e582242-5dd4-4883-b0c2-488e09a26595';

    const response = await makeApiCall(
      () => controller.retrievePrepaidCardStatement(
        userToken,
        destinationToken,
        documentToken
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: StatementResult = {
      fileContents: 'JVBERi0xLj........QKg2MjcKJSVFT0YK',
      filename: 'Statement-9506c668-11-17-2021.pdf',
      mimeType: 'application/pdf',
      token: 'docu-17a0da7e-dd4a-44ab-9bc5-73554d9c4b48',
      userToken: 'user-02e4d25a-af16-4e74-8b8d-6fa45b78af72',
      prepaidCardToken: 'dest-0aeed588-494c-444a-8c76-d5df54bdc435',
      from: '2021-10-18T00:00:00Z',
      to: '2021-11-17T00:00:00Z',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/prepaid-cards/dest-0aeed588-494c-444a-8c76-d5df54bdc435/statements/docu-17a0da7e-dd4a-44ab-9bc5-73554d9c4b48',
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

  it('should Test List Statements', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listStatements(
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

    const expected: StatementListResult = {
      payload: [
        {
          token: 'docu-17a0da7e-dd4a-44ab-9bc5-73554d9c4b48',
          userToken: 'user-02e4d25a-af16-4e74-8b8d-6fa45b78af72',
          prepaidCardToken: 'dest-0aeed588-494c-444a-8c76-d5df54bdc435',
          from: '2021-10-18T00:00:00Z',
          to: '2021-11-17T00:00:00Z',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-631b200f-665d-4dbe-bd01-3063c9dec97d/prepaid-cards/dest-0aeed588-494c-444a-8c76-d5df54bdc435/statements/docu-17a0da7e-dd4a-44ab-9bc5-73554d9c4b48',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'docu-b4879d40-372f-4dc5-ac85-c83b662a240e',
          userToken: 'user-02e4d25a-af16-4e74-8b8d-6fa45b78af72',
          prepaidCardToken: 'dest-0aeed588-494c-444a-8c76-d5df54bdc435',
          from: '2021-11-18T00:00:00Z',
          to: '2021-12-17T00:00:00Z',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-631b200f-665d-4dbe-bd01-3063c9dec97d/prepaid-cards/dest-0aeed588-494c-444a-8c76-d5df54bdc435/statements/docu-b4879d40-372f-4dc5-ac85-c83b662a240e',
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
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-631b200f-665d-4dbe-bd01-3063c9dec97d/prepaid-cards/dest-0aeed588-494c-444a-8c76-d5df54bdc435/statements',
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

  it('should Test Retrieve Statement', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const documentToken = 'docu-6e582242-5dd4-4883-b0c2-488e09a26595';

    const response = await makeApiCall(
      () => controller.retrieveStatement(userToken, documentToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: StatementResult = {
      fileContents: 'JVBERi0xLj........QKg2MjcKJSVFT0YK',
      filename: 'Statement-9506c668-11-17-2021.pdf',
      mimeType: 'application/pdf',
      token: 'docu-17a0da7e-dd4a-44ab-9bc5-73554d9c4b48',
      userToken: 'user-02e4d25a-af16-4e74-8b8d-6fa45b78af72',
      prepaidCardToken: 'dest-0aeed588-494c-444a-8c76-d5df54bdc435',
      from: '2021-10-18T00:00:00Z',
      to: '2021-11-17T00:00:00Z',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-ae92315b-6190-4e56-bdf5-c0189ac420a1/prepaid-cards/dest-0aeed588-494c-444a-8c76-d5df54bdc435/statements/docu-17a0da7e-dd4a-44ab-9bc5-73554d9c4b48',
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
});
