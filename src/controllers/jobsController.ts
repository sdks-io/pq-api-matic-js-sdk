/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions } from '../core.js';
import {
  PaymentJob,
  paymentJobSchema,
} from '../models/containers/paymentJob.js';
import { Languages, languagesSchema } from '../models/languages.js';
import {
  PaymentJobListResult,
  paymentJobListResultSchema,
} from '../models/paymentJobListResult.js';
import {
  PaymentJobResult,
  paymentJobResultSchema,
} from '../models/paymentJobResult.js';
import { number, optional, string } from '../schema.js';
import { BaseController } from './baseController.js';
import { ApiErrorResultError } from '../errors/apiErrorResultError.js';

export class JobsController extends BaseController {
  /**
   * Retrieve a list of [jobs](page:resources/jobs) that supports filtering, sorting, and pagination
   * through existing mechanisms.
   *
   *
   * @param page     Page number of specific page to return
   * @param pageSize Number of items to be displayed per page
   * @param filter   Filter request results by specific criteria.
   * @param sort     Sort request results by specific attribute.
   * @param language Filter results by language type.
   * @return Response from the API call
   */
  async listPaymentJobs(
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<PaymentJobListResult>> {
    const req = this.createRequest('GET', '/payments/jobs');
    const mapped = req.prepareArgs({
      page: [page, number()],
      pageSize: [pageSize, number()],
      filter: [filter, optional(string())],
      sort: [sort, optional(string())],
      language: [language, optional(languagesSchema)],
    });
    req.query('page', mapped.page);
    req.query('pageSize', mapped.pageSize);
    req.query('filter', mapped.filter);
    req.query('sort', mapped.sort);
    req.query('language', mapped.language);
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(paymentJobListResultSchema, requestOptions);
  }

  /**
   * Create a [payment](page:resources/jobs).
   *
   *
   * @param body
   * @return Response from the API call
   */
  async createPaymentJob(
    body?: PaymentJob,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<PaymentJobResult>> {
    const req = this.createRequest('POST', '/payments/jobs');
    const mapped = req.prepareArgs({
      body: [body, optional(paymentJobSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.json(mapped.body);
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(paymentJobResultSchema, requestOptions);
  }

  /**
   * Retrieve a single payment [job](page:resources/jobs).
   *
   *
   * @param jobToken  Auto-generated unique identifier representing a job, prefixed with `jobs-`.
   * @param filter    Filter request results by specific criteria.
   * @param language  Filter results by language type.
   * @return Response from the API call
   */
  async retrievePaymentJob(
    jobToken: string,
    filter?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<PaymentJobResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      jobToken: [jobToken, string()],
      filter: [filter, optional(string())],
      language: [language, optional(languagesSchema)],
    });
    req.query('filter', mapped.filter);
    req.query('language', mapped.language);
    req.appendTemplatePath`/payments/jobs/${mapped.jobToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(paymentJobResultSchema, requestOptions);
  }

  /**
   * Cancel an submitted payment [job](page:resources/jobs).
   *
   *
   * @param jobToken  Auto-generated unique identifier representing a job, prefixed with `jobs-`.
   * @return Response from the API call
   */
  async cancelPaymentJob(
    jobToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<PaymentJobResult>> {
    const req = this.createRequest('DELETE');
    const mapped = req.prepareArgs({ jobToken: [jobToken, string()] });
    req.appendTemplatePath`/payments/jobs/${mapped.jobToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(paymentJobResultSchema, requestOptions);
  }
}
