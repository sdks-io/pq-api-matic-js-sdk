/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions } from '../core.js';
import {
  SpendbackQuote,
  spendbackQuoteSchema,
} from '../models/containers/spendbackQuote.js';
import { Languages, languagesSchema } from '../models/languages.js';
import {
  SpendbackListResult,
  spendbackListResultSchema,
} from '../models/spendbackListResult.js';
import {
  SpendbackResult,
  spendbackResultSchema,
} from '../models/spendbackResult.js';
import { dict, number, optional, string } from '../schema.js';
import { BaseController } from './baseController.js';
import { ApiErrorResultError } from '../errors/apiErrorResultError.js';

export class SpendbackController extends BaseController {
  /**
   * Retrieve a list of [spendbacks](page:resources/spendbacks) that supports filtering, sorting, and
   * pagination through existing mechanisms.
   *
   *
   * @param page     Page number of specific page to return
   * @param pageSize Number of items to be displayed per page
   * @param filter   Filter request results by specific criteria.
   * @param sort     Sort request results by specific attribute.
   * @param language Filter results by language type.
   * @return Response from the API call
   */
  async listSpendbacks(
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SpendbackListResult>> {
    const req = this.createRequest('GET', '/spend-back');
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
    return req.callAsJson(spendbackListResultSchema, requestOptions);
  }

  /**
   * Create a [spendback](page:resources/spendbacks) quote.
   *
   *
   * @param body
   * @return Response from the API call
   */
  async createSpendbackQuote(
    body?: SpendbackQuote,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SpendbackResult>> {
    const req = this.createRequest('POST', '/spend-back');
    const mapped = req.prepareArgs({
      body: [body, optional(dict(spendbackQuoteSchema))],
    });
    req.header('Content-Type', 'application/json');
    req.json(mapped.body);
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(spendbackResultSchema, requestOptions);
  }

  /**
   * Retrieve a single [spendbacks](page:resources/spendbacks) quote using the spendback token.
   *
   *
   * @param spendbackToken  Auto-generated unique identifier representing an individual spend back
   *                                     transaction and quote, prefixed with `spnd-`.
   * @param page            Page number of specific page to return
   * @param pageSize        Number of items to be displayed per page
   * @param filter          Filter request results by specific criteria.
   * @param sort            Sort request results by specific attribute.
   * @param language        Filter results by language type.
   * @return Response from the API call
   */
  async retrieveSpendback(
    spendbackToken: string,
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SpendbackResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      spendbackToken: [spendbackToken, string()],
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
    req.appendTemplatePath`/spend-back/${mapped.spendbackToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(spendbackResultSchema, requestOptions);
  }

  /**
   * Accept an open [spendback](page:resources/spendbacks) quote.
   *
   *
   * @param spendbackToken  Auto-generated unique identifier representing an individual spend back
   *                                  transaction and quote, prefixed with `spnd-`.
   * @return Response from the API call
   */
  async acceptSpendbackQuote(
    spendbackToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SpendbackResult>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      spendbackToken: [spendbackToken, string()],
    });
    req.appendTemplatePath`/spend-back/${mapped.spendbackToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(spendbackResultSchema, requestOptions);
  }

  /**
   * Cancel an open [spendback](page:resources/spendbacks) quote.
   *
   *
   * @param spendbackToken  Auto-generated unique identifier representing an individual spend back
   *                                  transaction and quote, prefixed with `spnd-`.
   * @return Response from the API call
   */
  async cancelSpendbackQuote(
    spendbackToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SpendbackResult>> {
    const req = this.createRequest('DELETE');
    const mapped = req.prepareArgs({
      spendbackToken: [spendbackToken, string()],
    });
    req.appendTemplatePath`/spend-back/${mapped.spendbackToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(spendbackResultSchema, requestOptions);
  }
}
