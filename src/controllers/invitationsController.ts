/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions } from '../core.js';
import {
  CreateInvitation,
  createInvitationSchema,
} from '../models/createInvitation.js';
import {
  InvitationListResult,
  invitationListResultSchema,
} from '../models/invitationListResult.js';
import {
  InvitationResult,
  invitationResultSchema,
} from '../models/invitationResult.js';
import { Languages, languagesSchema } from '../models/languages.js';
import { number, optional, string } from '../schema.js';
import { BaseController } from './baseController.js';
import { ApiErrorResultError } from '../errors/apiErrorResultError.js';

export class InvitationsController extends BaseController {
  /**
   * Retrieve a list of [invitations](page:resources/invitations) that supports filtering, sorting, and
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
  async listInvitations(
    page: number,
    pageSize: number,
    filter?: string,
    sort?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<InvitationListResult>> {
    const req = this.createRequest('GET', '/invitations');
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
    return req.callAsJson(invitationListResultSchema, requestOptions);
  }

  /**
   * Create a [invitation](page:resources/invitations) quote.
   *
   *
   * @param body
   * @return Response from the API call
   */
  async createInvitation(
    body?: CreateInvitation,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<InvitationResult>> {
    const req = this.createRequest('POST', '/invitations');
    const mapped = req.prepareArgs({
      body: [body, optional(createInvitationSchema)],
    });
    req.header('Content-Type', 'application/json');
    req.json(mapped.body);
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(invitationResultSchema, requestOptions);
  }

  /**
   * Retrieve a single [invitation](page:resources/invitations).
   *
   *
   * @param invitationToken  Auto-generated unique identifier representing an invite, prefixed with `invt-
   *                                      `.
   * @param filter           Filter request results by specific criteria.
   * @param language         Filter results by language type.
   * @return Response from the API call
   */
  async retrieveInvitation(
    invitationToken: string,
    filter?: string,
    language?: Languages,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<InvitationResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      invitationToken: [invitationToken, string()],
      filter: [filter, optional(string())],
      language: [language, optional(languagesSchema)],
    });
    req.query('filter', mapped.filter);
    req.query('language', mapped.language);
    req.appendTemplatePath`/invitations/${mapped.invitationToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(invitationResultSchema, requestOptions);
  }

  /**
   * Accept an open [invitation](page:resources/invitations) quote.
   *
   *
   * @param invitationToken  Auto-generated unique identifier representing an invite, prefixed with `invt-`.
   * @return Response from the API call
   */
  async updateInvitation(
    invitationToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<InvitationResult>> {
    const req = this.createRequest('PUT');
    const mapped = req.prepareArgs({
      invitationToken: [invitationToken, string()],
    });
    req.appendTemplatePath`/invitations/${mapped.invitationToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(invitationResultSchema, requestOptions);
  }

  /**
   * Cancel an open [invitation](page:resources/invitations) quote.
   *
   *
   * @param invitationToken  Auto-generated unique identifier representing an invite, prefixed with `invt-`.
   * @return Response from the API call
   */
  async cancelInvitation(
    invitationToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<InvitationResult>> {
    const req = this.createRequest('DELETE');
    const mapped = req.prepareArgs({
      invitationToken: [invitationToken, string()],
    });
    req.appendTemplatePath`/invitations/${mapped.invitationToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(invitationResultSchema, requestOptions);
  }
}
