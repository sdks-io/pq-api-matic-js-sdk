/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions } from '../core.js';
import { Countries, countriesSchema } from '../models/countries.js';
import {
  CreateOrUpdateElectronicWallet,
  createOrUpdateElectronicWalletSchema,
} from '../models/createOrUpdateElectronicWallet.js';
import { Currencies, currenciesSchema } from '../models/currencies.js';
import {
  ElectronicWalletListResult,
  electronicWalletListResultSchema,
} from '../models/electronicWalletListResult.js';
import {
  ElectronicWalletRequirementListResult,
  electronicWalletRequirementListResultSchema,
} from '../models/electronicWalletRequirementListResult.js';
import {
  ElectronicWalletResult,
  electronicWalletResultSchema,
} from '../models/electronicWalletResult.js';
import {
  ElectronicWalletTypes,
  electronicWalletTypesSchema,
} from '../models/electronicWalletTypes.js';
import { Languages, languagesSchema } from '../models/languages.js';
import {
  OperationResult,
  operationResultSchema,
} from '../models/operationResult.js';
import { number, optional, string } from '../schema.js';
import { BaseController } from './baseController.js';
import { ApiErrorResultError } from '../errors/apiErrorResultError.js';

export class ElectronicWalletsController extends BaseController {
  /**
   * Retrieve a list of [electronic wallets](page:resources/electronic-wallets) that supports filtering,
   * sorting, and pagination through existing mechanisms.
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
  async listElectronicWallets(
    userToken: string,
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ElectronicWalletListResult>> {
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
    req.appendTemplatePath`/users/${mapped.userToken}/electronic-wallets`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(electronicWalletListResultSchema, requestOptions);
  }

  /**
   * Create a new [electronic wallet](page:resources/electronic-wallets) using a user token.
   *
   *
   * @param userToken    Auto-generated unique identifier representing a user,
   *                                                              prefixed with `user-`.
   * @param body
   * @return Response from the API call
   */
  async createElectronicWallet(
    userToken: string,
    body?: CreateOrUpdateElectronicWallet,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ElectronicWalletResult>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      body: [body, optional(createOrUpdateElectronicWalletSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.json(mapped.body);
    req.appendTemplatePath`/users/${mapped.userToken}/electronic-wallets`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(electronicWalletResultSchema, requestOptions);
  }

  /**
   * Retrieve requirements for adding a [electronic wallet](page:resources/electronic-wallets) using the
   * parameters provided.
   *
   *
   * @param userToken            Auto-generated unique identifier representing a user,
   *                                                      prefixed with `user-`.
   * @param electronicWalletType Filter results by electronic wallet type.
   * @param country              Filter results by country.
   * @param currency             Filter results by currency.
   * @return Response from the API call
   */
  async retrieveCreationRequirements(
    userToken: string,
    electronicWalletType?: ElectronicWalletTypes,
    country?: Countries,
    currency?: Currencies,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ElectronicWalletRequirementListResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      electronicWalletType: [
        electronicWalletType,
        optional(electronicWalletTypesSchema),
      ],
      country: [country, optional(countriesSchema)],
      currency: [currency, optional(currenciesSchema)],
    });
    req.query('electronicWalletType', mapped.electronicWalletType);
    req.query('country', mapped.country);
    req.query('currency', mapped.currency);
    req.appendTemplatePath`/users/${mapped.userToken}/electronic-wallets/requirements`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(
      electronicWalletRequirementListResultSchema,
      requestOptions
    );
  }

  /**
   * Retrieve a single [electronic wallet](page:resources/electronic-wallets) using a destination token.
   *
   *
   * @param userToken         Auto-generated unique identifier representing a user, prefixed with `user-`.
   * @param destinationToken  Auto-generated unique identifier representing a transfer destination,
   *                                       including prepaid cards, bank accounts, paper checks, and other users,
   *                                       prefixed with `dest-`.
   * @param page              Page number of specific page to return
   * @param pageSize          Number of items to be displayed per page
   * @param filter            Filter request results by specific criteria.
   * @param sort              Sort request results by specific attribute.
   * @param language          Filter results by language type.
   * @return Response from the API call
   */
  async retrieveElectronicWallet(
    userToken: string,
    destinationToken: string,
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ElectronicWalletResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      destinationToken: [destinationToken, string()],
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
    req.appendTemplatePath`/users/${mapped.userToken}/electronic-wallets/${mapped.destinationToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(electronicWalletResultSchema, requestOptions);
  }

  /**
   * Update a [electronic wallet](page:resources/electronic-wallets).
   *
   *
   * @param userToken         Auto-generated unique identifier representing a
   *                                                                   user, prefixed with `user-`.
   * @param destinationToken  Auto-generated unique identifier representing a
   *                                                                   transfer destination, including prepaid cards,
   *                                                                   bank accounts, paper checks, and other users,
   *                                                                   prefixed with `dest-`.
   * @param body
   * @return Response from the API call
   */
  async updateElectronicWallet(
    userToken: string,
    destinationToken: string,
    body?: CreateOrUpdateElectronicWallet,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<ElectronicWalletResult>> {
    const req = this.createRequest('PUT');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      destinationToken: [destinationToken, string()],
      body: [body, optional(createOrUpdateElectronicWalletSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.json(mapped.body);
    req.appendTemplatePath`/users/${mapped.userToken}/electronic-wallets/${mapped.destinationToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(electronicWalletResultSchema, requestOptions);
  }

  /**
   * Delete a user [electronic wallet](page:resources/electronic-wallets).
   *
   *
   * @param userToken         Auto-generated unique identifier representing a user, prefixed with `user-`.
   * @param destinationToken  Auto-generated unique identifier representing a transfer destination,
   *                                    including prepaid cards, bank accounts, paper checks, and other users, prefixed
   *                                    with `dest-`.
   * @return Response from the API call
   */
  async deleteElectronicWallet(
    userToken: string,
    destinationToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<OperationResult>> {
    const req = this.createRequest('DELETE');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      destinationToken: [destinationToken, string()],
    });
    req.appendTemplatePath`/users/${mapped.userToken}/electronic-wallets/${mapped.destinationToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(operationResultSchema, requestOptions);
  }
}
