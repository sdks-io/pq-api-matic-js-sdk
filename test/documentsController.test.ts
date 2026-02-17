/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  CreateOrUpdateDocumentFields,
  DocumentListResult,
  DocumentResult,
  DocumentsController,
  Languages,
  UploadFields,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('DocumentsController', () => {
  let controller : DocumentsController;

  beforeAll(() => {
    controller = new DocumentsController(testClient);
  });

  it('should Test List Documents', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listDocuments(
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

    const expected: DocumentListResult = {
      payload: [
        {
          createDate: '2022-05-04T18:59:38Z',
          token: 'docu-2053aaad-c1a5-45e2-a2da-f71287f32800',
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/documents/docu-2053aaad-c1a5-45e2-a2da-f71287f32800',
              params: {
                rel: 'self',
              },
            }
          ],
          fields: [
            {
              key: UploadFields.TYPE,
              value: 'DRIVERS_LICENSE',
            },
            {
              key: UploadFields.STATUS,
              value: 'PROVIDED',
            },
            {
              key: UploadFields.EXPIRATIONDATE,
              value: '10-31-2021',
            }
          ],
          filename: 'List.jpg',
          mimeType: 'image/jpeg',
        }
      ],
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/documents?page=1&pageSize=2',
          params: {
            rel: 'self',
          },
        }
      ],
      meta: {
        pageNo: '1',
        pageSize: '2',
        pageCount: '0',
        recordCount: '0',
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

  it('should Test Upload Document', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const fields: CreateOrUpdateDocumentFields = {
      fields: [
        {
          key: UploadFields.EXPIRATIONDATE,
          value: 'string',
        }
      ],
    };

    const response = await makeApiCall(
      () => controller.uploadDocument(userToken, fields, undefined)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DocumentResult = {
      createDate: '2022-05-04T18:59:38Z',
      token: 'docu-2053aaad-c1a5-45e2-a2da-f71287f32800',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/documents/docu-2053aaad-c1a5-45e2-a2da-f71287f32800',
          params: {
            rel: 'self',
          },
        }
      ],
      fields: [
        {
          key: UploadFields.EXPIRATIONDATE,
          value: '10-31-2021',
        },
        {
          key: UploadFields.TYPE,
          value: 'DRIVERS_LICENSE',
        },
        {
          key: UploadFields.STATUS,
          value: 'PROVIDED',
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

  it('should Test Upload Document1', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const fields: CreateOrUpdateDocumentFields = {
      fields: [
        {
          key: UploadFields.EXPIRATIONDATE,
          value: 'string',
        }
      ],
    };

    const response = await makeApiCall(
      () => controller.uploadDocument(userToken, fields, undefined)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DocumentResult = {
      createDate: '2022-05-04T18:59:38Z',
      token: 'docu-2053aaad-c1a5-45e2-a2da-f71287f32800',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/documents/docu-2053aaad-c1a5-45e2-a2da-f71287f32800',
          params: {
            rel: 'self',
          },
        }
      ],
      fields: [
        {
          key: UploadFields.EXPIRATIONDATE,
          value: '10-31-2021',
        },
        {
          key: UploadFields.TYPE,
          value: 'DRIVERS_LICENSE',
        },
        {
          key: UploadFields.STATUS,
          value: 'PROVIDED',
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

  it('should Test Retrieve Document', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const documentToken = 'docu-6e582242-5dd4-4883-b0c2-488e09a26595';

    const response = await makeApiCall(
      () => controller.retrieveDocument(userToken, documentToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DocumentResult = {
      createDate: '2022-05-04T18:59:38Z',
      token: 'docu-2053aaad-c1a5-45e2-a2da-f71287f32800',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/documents/docu-2053aaad-c1a5-45e2-a2da-f71287f32800',
          params: {
            rel: 'self',
          },
        }
      ],
      fields: [
        {
          key: UploadFields.EXPIRATIONDATE,
          value: '10-31-2021',
        },
        {
          key: UploadFields.TYPE,
          value: 'DRIVERS_LICENSE',
        },
        {
          key: UploadFields.STATUS,
          value: 'PROVIDED',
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

  it('should Test Replace Document', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const documentToken = 'docu-6e582242-5dd4-4883-b0c2-488e09a26595';

    const fields: CreateOrUpdateDocumentFields = {
      fields: [
        {
          key: UploadFields.EXPIRATIONDATE,
          value: 'string',
        }
      ],
    };

    const response = await makeApiCall(
      () => controller.replaceDocument(
        userToken,
        documentToken,
        fields,
        undefined
      )
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: DocumentResult = {
      createDate: '2022-05-04T18:59:38Z',
      token: 'docu-2053aaad-c1a5-45e2-a2da-f71287f32800',
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2bbfc967-d12e-4647-a887-d905172fb4bc/documents/docu-2053aaad-c1a5-45e2-a2da-f71287f32800',
          params: {
            rel: 'self',
          },
        }
      ],
      fields: [
        {
          key: UploadFields.EXPIRATIONDATE,
          value: '10-31-2021',
        },
        {
          key: UploadFields.TYPE,
          value: 'DRIVERS_LICENSE',
        },
        {
          key: UploadFields.STATUS,
          value: 'PROVIDED',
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
