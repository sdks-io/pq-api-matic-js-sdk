
# Getting Started with PQ API v2

## Introduction

PayQuicker offers a secure and instant payout platform that delivers payment to a payee-owned and insured bank account linked to a debit card, similar to a standard checking account.

As soon as the payment is made, funds are available in the insured account and available to spend instantly online through a virtual card, at retail with a plastic prepaid debit card, or by loading the card to a mobile wallet.

PayQuicker provides a RESTful API that allows authorized clients to send and receive payments, debit user's accounts for spendback, retrieve user account balance, retrieve user reports, and retrieve transaction reports.

## Install the Package

Run the following command from your project directory to install the package from npm:

```bash
npm install pq-api-matic-sdk@1.0.0
```

For additional package details, see the [Npm page for the pq-api-matic-sdk@1.0.0 npm](https://www.npmjs.com/package/pq-api-matic-sdk/v/1.0.0).

## Test the SDK

To validate the functionality of this SDK, you can execute all tests located in the `test` directory. This SDK utilizes `Jest` as both the testing framework and test runner.

To run the tests, navigate to the root directory of the SDK and execute the following command:

```bash
npm run test
```

Or you can also run tests with coverage report:

```bash
npm run test:coverage
```

## Initialize the API Client

**_Note:_** Documentation for the client can be found [here.](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/client.md)

The following parameters are configurable for the API Client:

| Parameter | Type | Description |
|  --- | --- | --- |
| xMyPayQuickerVersion | `string` | Date-based API Version specified in the header *required* on all calls.<br>*Default*: `'2026.02.01'` |
| sandboxInstance | `SandboxInstance` | Sandbox Environments<br>*Default*: `SandboxInstance.Sandbox` |
| uatInstance | `UatInstance` | UAT Environments<br>*Default*: `UatInstance.Uat1` |
| environment | [`Environment`](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/README.md#environments) | The API environment. <br> **Default: `Environment.Sandbox`** |
| timeout | `number` | Timeout for API calls.<br>*Default*: `0` |
| httpClientOptions | [`Partial<HttpClientOptions>`](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/http-client-options.md) | Stable configurable http client options. |
| unstableHttpClientOptions | `any` | Unstable configurable http client options. |
| logging | [`PartialLoggingOptions`](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/partial-logging-options.md) | Logging Configuration to enable logging |
| serverCredentials | [`ServerCredentials`](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/auth/oauth-2-client-credentials-grant.md) | The credential object for server |
| clientsideCredentials | [`ClientsideCredentials`](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/auth/oauth-2-bearer-token.md) | The credential object for clientside |

The API client can be initialized as follows:

### Code-Based Client Initialization

```ts
import {
  Client,
  Environment,
  LogLevel,
  OAuthScopeServer,
  SandboxInstance,
  UatInstance,
} from 'pq-api-matic-sdk';

const client = new Client({
  serverCredentials: {
    oAuthClientId: 'OAuthClientId',
    oAuthClientSecret: 'OAuthClientSecret',
    oAuthScopes: [
      OAuthScopeServer.Readonly,
      OAuthScopeServer.Modify
    ]
  },
  clientsideCredentials: {
    accessToken: 'AccessToken'
  },
  xMyPayQuickerVersion: '2026.02.01',
  timeout: 0,
  environment: Environment.Sandbox,
  logging: {
    logLevel: LogLevel.Info,
    logRequest: {
      logBody: true
    },
    logResponse: {
      logHeaders: true
    }
  },
  sandboxInstance: SandboxInstance.Sandbox,
  uatInstance: UatInstance.Uat1,
});
```

### Configuration-Based Client Initialization

```ts
import * as path from 'path';
import * as fs from 'fs';
import { Client } from 'pq-api-matic-sdk';

// Provide absolute path for the configuration file
const absolutePath = path.resolve('./config.json');

// Read the configuration file content
const fileContent = fs.readFileSync(absolutePath, 'utf-8');

// Initialize client from JSON configuration content
const client = Client.fromJsonConfig(fileContent);
```

See the [Configuration-Based Client Initialization](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/configuration-based-client-initialization.md) section for details.

### Environment-Based Client Initialization

```ts
import * as dotenv from 'dotenv';
import * as path from 'path';
import * as fs from 'fs';
import { Client } from 'pq-api-matic-sdk';

// Optional - Provide absolute path for the .env file
const absolutePath = path.resolve('./.env');

if (fs.existsSync(absolutePath)) {
  // Load environment variables from .env file
  dotenv.config({ path: absolutePath, override: true });
}

// Initialize client using environment variables
const client = Client.fromEnvironment(process.env);
```

See the [Environment-Based Client Initialization](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/environment-based-client-initialization.md) section for details.

## Environments

The SDK can be configured to use a different environment for making API calls. Available environments are:

### Fields

| Name | Description |
|  --- | --- |
| Production | Production |
| Sandbox | **Default** Sandbox is used for both sandbox testing and customer UAT. |
| Uat | UAT is used for both sandbox testing and customer UAT. |
| Development | Development is used for local development testing. |

## Authorization

This API uses the following authentication schemes.

* [`server (OAuth 2 Client Credentials Grant)`](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/auth/oauth-2-client-credentials-grant.md)
* [`clientside (OAuth 2 Bearer token)`](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/auth/oauth-2-bearer-token.md)

## List of APIs

* [Agreements](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/agreements.md)
* [Balances](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/balances.md)
* [Bank Accounts](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/bank-accounts.md)
* [Client Side](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/client-side.md)
* [Compliance](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/compliance.md)
* [Documents](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/documents.md)
* [Electronic Wallets](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/electronic-wallets.md)
* [Events](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/events.md)
* [Invitations](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/invitations.md)
* [Jobs](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/jobs.md)
* [Payments](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/payments.md)
* [Prepaid Cards](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/prepaid-cards.md)
* [Program](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/program.md)
* [Receipts](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/receipts.md)
* [Spendback](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/spendback.md)
* [Spendback Refunds](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/spendback-refunds.md)
* [Statements](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/statements.md)
* [Transfers](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/transfers.md)
* [Users](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/users.md)
* [Webhooks](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/controllers/webhooks.md)

## SDK Infrastructure

### Configuration

* [HttpClientOptions](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/http-client-options.md)
* [RetryConfiguration](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/retry-configuration.md)
* [ProxySettings](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/proxy-settings.md)
* [Configuration-Based Client Initialization](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/configuration-based-client-initialization.md)
* [Environment-Based Client Initialization](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/environment-based-client-initialization.md)
* [PartialLoggingOptions](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/partial-logging-options.md)
* [PartialRequestLoggingOptions](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/partial-request-logging-options.md)
* [PartialResponseLoggingOptions](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/partial-response-logging-options.md)
* [LoggerInterface](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/logger-interface.md)

### HTTP

* [HttpRequest](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/http-request.md)

### Utilities

* [ApiResponse](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/api-response.md)
* [ApiError](https://www.github.com/sdks-io/pq-api-matic-js-sdk/tree/1.0.0/doc/api-error.md)

