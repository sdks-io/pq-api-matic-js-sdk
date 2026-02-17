/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import { Configuration, Environment } from './configuration.js';
import {
  LoggingOptions,
  mergeLoggingOptions,
  NullLogger,
  RetryConfiguration,
} from './core.js';
import { SandboxInstance } from './models/sandboxInstance.js';
import { UatInstance } from './models/uatInstance.js';

/** Default values for the configuration parameters of the client. */
export const DEFAULT_CONFIGURATION: Configuration = {
  timeout: 0,
  xMyPayQuickerVersion: '2026.02.01',
  environment: Environment.Sandbox,
  sandboxInstance: SandboxInstance.Sandbox,
  uatInstance: UatInstance.Uat1,
};

/** Default values for retry configuration parameters. */
export const DEFAULT_RETRY_CONFIG: RetryConfiguration = {
  maxNumberOfRetries: 0,
  retryOnTimeout: true,
  retryInterval: 1,
  maximumRetryWaitTime: 0,
  backoffFactor: 2,
  httpStatusCodesToRetry: [408, 413, 429, 500, 502, 503, 504, 521, 522, 524],
  httpMethodsToRetry: ['GET', 'PUT'],
};

/** Default values for logging options. */
export const DEFAULT_LOGGING_OPTIONS: LoggingOptions = mergeLoggingOptions({
  logger: new NullLogger(),
});
