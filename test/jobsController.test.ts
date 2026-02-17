/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { JobsController, Languages } from '../src';
import { testClient } from './testClient.js';
import { expectHeadersToMatch, makeApiCall } from './testHelper.js';

describe('JobsController', () => {
  let controller : JobsController;

  beforeAll(() => {
    controller = new JobsController(testClient);
  });

  it('should Test List Payment Jobs', async () => {
    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listPaymentJobs(page, pageSize, filter, sort, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Create Payment Job', async () => {
    const response = await makeApiCall(
      () => controller.createPaymentJob(undefined)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Create Payment Job1', async () => {
    const response = await makeApiCall(
      () => controller.createPaymentJob(undefined)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Retrieve Payment Job', async () => {
    const jobToken = 'jobs-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const filter = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.retrievePaymentJob(jobToken, filter, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });

  it('should Test Cancel Payment Job', async () => {
    const jobToken = 'jobs-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const response = await makeApiCall(
      () => controller.cancelPaymentJob(jobToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);
  });
});
