/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions } from '../core.js';
import {
  AuthorizationListResult,
  authorizationListResultSchema,
} from '../models/authorizationListResult.js';
import { Languages, languagesSchema } from '../models/languages.js';
import {
  OrderPrepaidCard,
  orderPrepaidCardSchema,
} from '../models/orderPrepaidCard.js';
import {
  PrepaidCardListResult,
  prepaidCardListResultSchema,
} from '../models/prepaidCardListResult.js';
import {
  PrepaidCardResult,
  prepaidCardResultSchema,
} from '../models/prepaidCardResult.js';
import {
  ReplacePrepaidCard,
  replacePrepaidCardSchema,
} from '../models/replacePrepaidCard.js';
import {
  UpdatePrepaidCard,
  updatePrepaidCardSchema,
} from '../models/updatePrepaidCard.js';
import { number, optional, string } from '../schema.js';
import { BaseController } from './baseController.js';
import { ApiErrorResultError } from '../errors/apiErrorResultError.js';

export class PrepaidCardsController extends BaseController {
  /**
   * Retrieve a list of [prepaid cards](page:resources/prepaid-cards) by user token that supports
   * filtering, sorting, and pagination through existing mechanisms.
   *
   *
   * @param userToken  Auto-generated unique identifier representing a user, prefixed with `user-`.
   * @param page       Page number of specific page to return
   * @param pageSize   Number of items to be displayed per page
   * @param filter     Filter request results by specific criteria.
   * @param sort       Sort request results by specific attribute.
   * @param language   Filter results by language type.
   * @return Response from the API call
   */
  async listPrepaidCards(
    userToken: string,
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<PrepaidCardListResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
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
    req.appendTemplatePath`/users/${mapped.userToken}/prepaid-cards`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(prepaidCardListResultSchema, requestOptions);
  }

  /**
   * Order a [prepaid card](page:resources/prepaid-cards) for the user by specifying a cardPackage.
   *
   * Assign a prepaid card to a user when a program token and card reference number are supplied.
   *
   * @param userToken    Auto-generated unique identifier representing a user, prefixed
   *                                                with `user-`.
   * @param body
   * @return Response from the API call
   */
  async orderPrepaidCard(
    userToken: string,
    body?: OrderPrepaidCard,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<PrepaidCardResult>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      body: [body, optional(orderPrepaidCardSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.json(mapped.body);
    req.appendTemplatePath`/users/${mapped.userToken}/prepaid-cards`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(prepaidCardResultSchema, requestOptions);
  }

  /**
   * Replace a [prepaid card](page:resources/prepaid-cards) by destination token.
   *
   *
   * @param userToken         Auto-generated unique identifier representing a user,
   *                                                       prefixed with `user-`.
   * @param destinationToken  Auto-generated unique identifier representing a transfer
   *                                                       destination, including prepaid cards, bank accounts, paper
   *                                                       checks, and other users, prefixed with `dest-`.
   * @param body
   * @return Response from the API call
   */
  async replacePrepaidCard(
    userToken: string,
    destinationToken: string,
    body?: ReplacePrepaidCard,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<PrepaidCardResult>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      destinationToken: [destinationToken, string()],
      body: [body, optional(replacePrepaidCardSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.json(mapped.body);
    req.appendTemplatePath`/users/${mapped.userToken}/prepaid-cards/${mapped.destinationToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(prepaidCardResultSchema, requestOptions);
  }

  /**
   * Retrieve [prepaid card](page:resources/prepaid-cards) details by destination token.
   *
   *
   * @param userToken         Auto-generated unique identifier representing a user, prefixed with `user-`.
   * @param destinationToken  Auto-generated unique identifier representing a transfer destination,
   *                                    including prepaid cards, bank accounts, paper checks, and other users, prefixed
   *                                    with `dest-`.
   * @return Response from the API call
   */
  async retrievePrepaidCard(
    userToken: string,
    destinationToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<PrepaidCardResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      destinationToken: [destinationToken, string()],
    });
    req.appendTemplatePath`/users/${mapped.userToken}/prepaid-cards/${mapped.destinationToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(prepaidCardResultSchema, requestOptions);
  }

  /**
   * Partial [prepaid card](page:resources/prepaid-cards) update.
   *
   *
   * @param userToken         Auto-generated unique identifier representing a user,
   *                                                      prefixed with `user-`.
   * @param destinationToken  Auto-generated unique identifier representing a transfer
   *                                                      destination, including prepaid cards, bank accounts, paper
   *                                                      checks, and other users, prefixed with `dest-`.
   * @param body
   * @return Response from the API call
   */
  async updatePrepaidCard(
    userToken: string,
    destinationToken: string,
    body?: UpdatePrepaidCard,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<PrepaidCardResult>> {
    const req = this.createRequest('PATCH');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      destinationToken: [destinationToken, string()],
      body: [body, optional(updatePrepaidCardSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.json(mapped.body);
    req.appendTemplatePath`/users/${mapped.userToken}/prepaid-cards/${mapped.destinationToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(prepaidCardResultSchema, requestOptions);
  }

  /**
   * TODO
   *
   * @param userToken         Auto-generated unique identifier representing a user, prefixed with `user-`.
   * @param destinationToken  Auto-generated unique identifier representing a transfer destination,
   *                                    including prepaid cards, bank accounts, paper checks, and other users, prefixed
   *                                    with `dest-`.
   * @return Response from the API call
   */
  async listCardAuthorizations(
    userToken: string,
    destinationToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<AuthorizationListResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      destinationToken: [destinationToken, string()],
    });
    req.appendTemplatePath`/users/${mapped.userToken}/prepaid-cards/${mapped.destinationToken}/authorizations`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(authorizationListResultSchema, requestOptions);
  }
}
