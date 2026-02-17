/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  accessTokenAuthenticationProvider,
  compositeAuthenticationProvider,
  OAuthConfiguration,
  requestAuthenticationProvider,
} from './authentication.js';
import { Configuration } from './configuration.js';
import { OAuthToken } from './models/oAuthToken.js';
import { ServerManager } from './serverManager.js';

export function createAuthProviderFromConfig(
  config: Partial<Configuration>,
  server: () => ServerManager | undefined
) {
  const authConfig = {
    server:
      config.serverCredentials &&
      requestAuthenticationProvider(
        config.serverCredentials.oAuthToken,
        serverTokenProvider(
          server,
          config.serverCredentials.oAuthTokenProvider
        ),
        config.serverCredentials.oAuthOnTokenUpdate,
        {
          clockSkew: config.serverCredentials.oAuthClockSkew,
        } as OAuthConfiguration
      ),
    clientside:
      config.clientsideCredentials &&
      accessTokenAuthenticationProvider(config.clientsideCredentials),
  };

  return compositeAuthenticationProvider<
    keyof typeof authConfig,
    typeof authConfig
  >(authConfig);
}

function serverTokenProvider(
  server: () => ServerManager | undefined,
  defaultProvider:
    | ((
        lastOAuthToken: OAuthToken | undefined,
        authManager: ServerManager
      ) => Promise<OAuthToken>)
    | undefined
): ((token: OAuthToken | undefined) => Promise<OAuthToken>) | undefined {
  return (token: OAuthToken | undefined) => {
    const manager = server();
    if (manager === undefined) {
      throw Error('Unable to find the OAuthManager instance');
    }
    if (defaultProvider === undefined) {
      return manager.updateToken(token);
    }
    return defaultProvider(token, manager);
  };
}
