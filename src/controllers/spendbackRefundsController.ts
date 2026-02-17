/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions } from '../core.js';
import {
  CreateSpendbackRefundQuote,
  createSpendbackRefundQuoteSchema,
} from '../models/createSpendbackRefundQuote.js';
import { Languages, languagesSchema } from '../models/languages.js';
import {
  SpendbackRefundListResult,
  spendbackRefundListResultSchema,
} from '../models/spendbackRefundListResult.js';
import {
  SpendbackRefundResult,
  spendbackRefundResultSchema,
} from '../models/spendbackRefundResult.js';
import { number, optional, string } from '../schema.js';
import { BaseController } from './baseController.js';
import { ApiErrorResultError } from '../errors/apiErrorResultError.js';

export class SpendbackRefundsController extends BaseController {
  /**
   * Retrieve a list of [spendbacks](page:resources/spendbacks) refunds that supports filtering, sorting,
   * and pagination through existing mechanisms.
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
  async listSpendbackRefunds(
    spendbackToken: string,
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SpendbackRefundListResult>> {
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
    req.appendTemplatePath`/spend-back/${mapped.spendbackToken}/refund`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(spendbackRefundListResultSchema, requestOptions);
  }

  /**
   * Perform a [spendback](page:resources/spendbacks) refund for a partial amount.
   *
   *
   * @param spendbackToken  Auto-generated unique identifier representing an
   *                                                             individual spend back transaction and quote, prefixed
   *                                                             with `spnd-`.
   * @param body
   * @return Response from the API call
   */
  async createSpendbackRefundQuote(
    spendbackToken: string,
    body?: CreateSpendbackRefundQuote,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SpendbackRefundResult>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      spendbackToken: [spendbackToken, string()],
      body: [body, optional(createSpendbackRefundQuoteSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.json(mapped.body);
    req.appendTemplatePath`/spend-back/${mapped.spendbackToken}/refund`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(spendbackRefundResultSchema, requestOptions);
  }

  /**
   * Cancel an spendback refund quote.
   *
   *
   * @param spendbackToken  Auto-generated unique identifier representing an individual spend back
   *                                  transaction and quote, prefixed with `spnd-`.
   * @param refundToken     Auto-generated unique identifier representing an individual spend back refund
   *                                  transaction and quote, prefixed with `rfnd-`.
   * @return Response from the API call
   */
  async cancelSpendbackRefundQuote(
    spendbackToken: string,
    refundToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SpendbackRefundResult>> {
    const req = this.createRequest('DELETE');
    const mapped = req.prepareArgs({
      spendbackToken: [spendbackToken, string()],
      refundToken: [refundToken, string()],
    });
    req.appendTemplatePath`/spend-back/${mapped.spendbackToken}/refund/${mapped.refundToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(spendbackRefundResultSchema, requestOptions);
  }

  /**
   * Retrieve a single spendback refund using the rfnd token
   *
   * @param spendbackToken  Auto-generated unique identifier representing an individual spend back
   *                                     transaction and quote, prefixed with `spnd-`.
   * @param refundToken     Auto-generated unique identifier representing an individual spend back refund
   *                                     transaction and quote, prefixed with `rfnd-`.
   * @param page            Page number of specific page to return
   * @param pageSize        Number of items to be displayed per page
   * @param filter          Filter request results by specific criteria.
   * @param sort            Sort request results by specific attribute.
   * @param language        Filter results by language type.
   * @return Response from the API call
   */
  async retrieveSpendbackRefund(
    spendbackToken: string,
    refundToken: string,
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SpendbackRefundResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      spendbackToken: [spendbackToken, string()],
      refundToken: [refundToken, string()],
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
    req.appendTemplatePath`/spend-back/${mapped.spendbackToken}/refund/${mapped.refundToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(spendbackRefundResultSchema, requestOptions);
  }

  /**
   * Accept a spendback return quote.
   *
   * @param spendbackToken  Auto-generated unique identifier representing an individual spend back
   *                                  transaction and quote, prefixed with `spnd-`.
   * @param refundToken     Auto-generated unique identifier representing an individual spend back refund
   *                                  transaction and quote, prefixed with `rfnd-`.
   * @return Response from the API call
   */
  async acceptSpendbackRefundQuote(
    spendbackToken: string,
    refundToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<SpendbackRefundResult>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      spendbackToken: [spendbackToken, string()],
      refundToken: [refundToken, string()],
    });
    req.appendTemplatePath`/spend-back/${mapped.spendbackToken}/refund/${mapped.refundToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(spendbackRefundResultSchema, requestOptions);
  }
}
