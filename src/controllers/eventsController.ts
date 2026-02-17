/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { ApiResponse, RequestOptions } from '../core.js';
import {
  EventListResult,
  eventListResultSchema,
} from '../models/eventListResult.js';
import {
  UserEventResult,
  userEventResultSchema,
} from '../models/userEventResult.js';
import { string } from '../schema.js';
import { BaseController } from './baseController.js';
import { ApiErrorResultError } from '../errors/apiErrorResultError.js';

export class EventsController extends BaseController {
  /**
   * Retrieve a list of [user events](page:resources/user#list-user-events) that supports filtering,
   * sorting, and pagination through existing mechanisms.
   *
   *
   * @param userToken  Auto-generated unique identifier representing a user, prefixed with `user-`.
   * @return Response from the API call
   */
  async listEvents(
    userToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<EventListResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({ userToken: [userToken, string()] });
    req.appendTemplatePath`/users/${mapped.userToken}/events`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(eventListResultSchema, requestOptions);
  }

  /**
   * Retrieve a single [user event](page:resources/user#get-user-event).
   *
   *
   * @param userToken   Auto-generated unique identifier representing a user, prefixed with `user-`.
   * @param eventToken  Auto-generated unique identifier representing an event, prefixed with `evnt-`.
   * @return Response from the API call
   */
  async retrieveEvent(
    userToken: string,
    eventToken: string,
    requestOptions?: RequestOptions
  ): Promise<ApiResponse<UserEventResult>> {
    const req = this.createRequest('GET');
    const mapped = req.prepareArgs({
      userToken: [userToken, string()],
      eventToken: [eventToken, string()],
    });
    req.appendTemplatePath`/users/${mapped.userToken}/events/${mapped.eventToken}`;
    req.throwOn(400, ApiErrorResultError, '');
    req.throwOn(500, ApiErrorResultError, '');
    req.defaultToError(ApiErrorResultError);
    req.authenticate([{ server: true }]);
    return req.callAsJson(userEventResultSchema, requestOptions);
  }
}
