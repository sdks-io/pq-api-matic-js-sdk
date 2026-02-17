/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  ApiResponse,
  createFormData,
  FileWrapper,
  RequestOptions,
} from '../core.js';
import {
  CreateOrUpdateDocumentFields,
  createOrUpdateDocumentFieldsSchema,
} from '../models/createOrUpdateDocumentFields.js';
import {
  DocumentListResult,
  documentListResultSchema,
} from '../models/documentListResult.js';
import {
  DocumentRequirementsListResult,
  documentRequirementsListResultSchema,
} from '../models/documentRequirementsListResult.js';
import {
  DocumentResult,
  documentResultSchema,
} from '../models/documentResult.js';
import { Languages, languagesSchema } from '../models/languages.js';
import { number, optional, string } from '../schema.js';
import { BaseController } from './baseController.js';
import { ApiErrorResultError } from '../errors/apiErrorResultError.js';

export class DocumentsController extends BaseController {
  /**
   * Retrieve a list of user [documents](page:resources/documents) that supports filtering, sorting, and
   * pagination through existing mechanisms.
   *
   * @param userToken  Auto-generated unique identifier representing a user, prefixed with `user-`.
   * @param page       Page number of specific page to return
   * @param pageSize   Number of items to be displayed per page
   * @param filter     Filter request results by specific criteria.
   * @param sort       Sort request results by specific attribute.
   * @param language   Filter results by language type.
   * @return Response from the API call
   */
  async listDocuments(
    userToken: string,
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DocumentListResult>> {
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
    req.appendTemplatePath`/users/${mapped.userToken}/documents`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(documentListResultSchema, requestOptions);
  }

  /**
   * Upload a user [document](page:resources/documents).
   *
   *
   * @param userToken  Auto-generated unique identifier representing a user,
   *                                                          prefixed with `user-`.
   * @param fields
   * @param upload     Document to be uploaded
   * @return Response from the API call
   */
  async uploadDocument(
    userToken: string,
    fields?: CreateOrUpdateDocumentFields,
    upload?: FileWrapper,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DocumentResult>> {
    const req = this.createRequest('POST');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      fields: [fields, optional(createOrUpdateDocumentFieldsSchema)],
    });
    const fieldsHeaders = { 'Content-Type': 'application/json' };
    const uploadHeaders = { 'Content-Type': 'image/png' };
    req.formData({
      fields: createFormData(mapped.fields, fieldsHeaders),
      upload: upload?.withOptions({ headers: uploadHeaders }),
    });
    req.appendTemplatePath`/users/${mapped.userToken}/documents`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(documentResultSchema, requestOptions);
  }

  /**
   * Retrieve a single user [document](page:resources/documents) by its document token.
   *
   *
   * @param userToken      Auto-generated unique identifier representing a user, prefixed with `user-`.
   * @param documentToken  Auto-generated unique identifier representing an uploaded document, prefixed with
   *                                 `docu-`.
   * @return Response from the API call
   */
  async retrieveDocument(
    userToken: string,
    documentToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DocumentResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      documentToken: [documentToken, string()],
    });
    req.appendTemplatePath`/users/${mapped.userToken}/documents/${mapped.documentToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(documentResultSchema, requestOptions);
  }

  /**
   * Replace the user [documents](page:resources/documents) at the given document token.
   *
   *
   * @param userToken      Auto-generated unique identifier representing a user,
   *                                                              prefixed with `user-`.
   * @param documentToken  Auto-generated unique identifier representing an
   *                                                              uploaded document, prefixed with `docu-`.
   * @param fields
   * @param upload         Document to be uploaded
   * @return Response from the API call
   */
  async replaceDocument(
    userToken: string,
    documentToken: string,
    fields?: CreateOrUpdateDocumentFields,
    upload?: FileWrapper,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DocumentResult>> {
    const req = this.createRequest('PUT');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      documentToken: [documentToken, string()],
      fields: [fields, optional(createOrUpdateDocumentFieldsSchema)],
    });
    const fieldsHeaders = { 'Content-Type': 'application/json' };
    const uploadHeaders = { 'Content-Type': 'image/png' };
    req.formData({
      fields: createFormData(mapped.fields, fieldsHeaders),
      upload: upload?.withOptions({ headers: uploadHeaders }),
    });
    req.appendTemplatePath`/users/${mapped.userToken}/documents/${mapped.documentToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(documentResultSchema, requestOptions);
  }

  /**
   * Returns a list of user documents that the user can provide
   *
   * @param userToken  Auto-generated unique identifier representing a user, prefixed with `user-`.
   * @param page       Page number of specific page to return
   * @param pageSize   Number of items to be displayed per page
   * @param filter     Filter request results by specific criteria.
   * @param sort       Sort request results by specific attribute.
   * @param language   Filter results by language type.
   * @return Response from the API call
   */
  async listUserDocumentRequirements(
    userToken: string,
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<DocumentRequirementsListResult>> {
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
    req.appendTemplatePath`/users/${mapped.userToken}/documents/requirements`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(documentRequirementsListResultSchema, requestOptions);
  }
}
