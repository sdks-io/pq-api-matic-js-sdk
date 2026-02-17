/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  Client,
  Configuration,
  Environment,
  SandboxInstance,
  UatInstance,
} from '../src';

export const testClient = new Client(createConfigurationFromEnvironment());

function createConfigurationFromEnvironment(): Partial<Configuration> {
  const config: Partial<Configuration> = {};

  const environment = process.env.PAY_QUICKER_SDK_ENVIRONMENT;
  const sandboxInstance = process.env.PAY_QUICKER_SDK_SANDBOX_INSTANCE;
  const uatInstance = process.env.PAY_QUICKER_SDK_UAT_INSTANCE;
  const timeout = process.env.PAY_QUICKER_SDK_TIMEOUT;
  const xMyPayQuickerVersion = process.env.PAY_QUICKER_SDK_X_MY_PAY_QUICKER_VERSION;
  const oAuthClientId = process.env.PAY_QUICKER_SDK_O_AUTH_CLIENT_ID;
  const oAuthClientSecret = process.env.PAY_QUICKER_SDK_O_AUTH_CLIENT_SECRET;
  const accessToken = process.env.PAY_QUICKER_SDK_ACCESS_TOKEN;

  if (environment !== undefined) {
    config.environment = environment as Environment;
  }

  if (sandboxInstance !== undefined) {
    config.sandboxInstance = sandboxInstance as SandboxInstance;
  }

  if (uatInstance !== undefined) {
    config.uatInstance = uatInstance as UatInstance;
  }

  if (timeout !== undefined && timeout !== '') {
    config.timeout = parseInt(timeout);
  }

  if (xMyPayQuickerVersion !== undefined) {
    config.xMyPayQuickerVersion = xMyPayQuickerVersion;
  }

  if (oAuthClientId !== undefined && oAuthClientSecret !== undefined) {
    config.serverCredentials = {
      oAuthClientId: oAuthClientId,
      oAuthClientSecret: oAuthClientSecret,
    };
  }

  if (accessToken !== undefined) {
    config.clientsideCredentials = { accessToken: accessToken };
  }

  return config;
}
