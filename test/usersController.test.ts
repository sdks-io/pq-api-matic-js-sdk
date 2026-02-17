/**
 * PayQuickerSDK
 *
 * This file was automatically generated for PayQuicker by APIMATIC v3.0 ( https://www.apimatic.io ).
 */

import {
  Addresses,
  BusinessContactRoles,
  Countries,
  CreateOrUpdateUser,
  Currencies,
  Genders,
  GovernmentIds,
  Languages,
  Occupations,
  TaxResidentStatuses,
  UserListResult,
  UserResult,
  UsersController,
  UserStatuses,
  UserTypes,
} from '../src';
import { testClient } from './testClient.js';
import {
  expectHeadersToMatch,
  expectMatchingWithOptions,
  makeApiCall,
} from './testHelper.js';

describe('UsersController', () => {
  let controller : UsersController;

  beforeAll(() => {
    controller = new UsersController(testClient);
  });

  it('should Test List Users', async () => {
    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listUsers(page, pageSize, filter, sort, language)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: UserListResult = {
      payload: [
        {
          token: 'user-19c60cc6-71c3-4db0-9092-4d422410c87e',
          addressLine1: '400 Linden Oaks',
          addressLine2: 'Rochester, NY 14625-2818',
          city: 'Rochester',
          country: Countries.US,
          countryOfBirth: Countries.US,
          countryOfNationality: Countries.US,
          createdOn: '2021-06-07T21:23:41Z',
          dateOfBirth: '1991-04-13T00:00:00Z',
          email: 'PQTESTEMAIL+Caden_Aufderhar@GMAIL.COM',
          firstName: 'Susie',
          gender: Genders.MALE,
          language: Languages.EnUS,
          lastName: 'Fadel',
          mobileNumber: '+1 585-987-6543',
          mobileNumberCountry: Countries.US,
          phoneNumber: '+1 585-987-6543',
          phoneNumberCountry: Countries.US,
          postalCode: '14625',
          programUserId: 'Haley_Ryan',
          region: 'NY',
          status: UserStatuses.ACTIVE,
          userType: UserTypes.INDIVIDUAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-19c60cc6-71c3-4db0-9092-4d422410c87e',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'user-2d926d31-a609-40e1-b28a-a32e0aeb6a79',
          addressLine1: '400 Linden Oaks',
          addressLine2: 'Rochester, NY 14625-2818',
          city: 'Rochester',
          country: Countries.US,
          countryOfBirth: Countries.US,
          countryOfNationality: Countries.US,
          createdOn: '2021-06-08T16:04:54Z',
          dateOfBirth: '1991-04-13T00:00:00Z',
          email: 'PQTESTEMAIL+Milton_Cronin9@GMAIL.COM',
          firstName: 'Alycia',
          gender: Genders.MALE,
          language: Languages.EnUS,
          lastName: 'McLaughlin',
          mobileNumber: '+1 585-987-6543',
          mobileNumberCountry: Countries.US,
          phoneNumber: '+1 585-987-6543',
          phoneNumberCountry: Countries.US,
          postalCode: '14625',
          programUserId: 'Elliot.Sawayn',
          region: 'NY',
          status: UserStatuses.ACTIVE,
          userType: UserTypes.INDIVIDUAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2d926d31-a609-40e1-b28a-a32e0aeb6a79',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'user-80df50a2-3cc8-462d-87c8-cf3e266994c8',
          addressLine1: '400 Linden Oaks',
          addressLine2: 'Rochester, NY 14625-2818',
          city: 'Rochester',
          country: Countries.US,
          countryOfBirth: Countries.US,
          countryOfNationality: Countries.US,
          createdOn: '2021-06-08T16:13:53Z',
          dateOfBirth: '1991-04-13T00:00:00Z',
          email: 'PQTESTEMAIL+Meta50@GMAIL.COM',
          firstName: 'Trisha',
          gender: Genders.MALE,
          governmentId: '000000000',
          language: Languages.EnUS,
          lastName: 'Leffler',
          mobileNumber: '+1 585-987-6543',
          mobileNumberCountry: Countries.US,
          phoneNumber: '+1 585-987-6543',
          phoneNumberCountry: Countries.US,
          postalCode: '14625',
          programUserId: 'Nona49',
          region: 'NY',
          status: UserStatuses.ACTIVE,
          userType: UserTypes.INDIVIDUAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-80df50a2-3cc8-462d-87c8-cf3e266994c8',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'user-b26db8d1-ebb1-4367-aad4-3ffb6f0f17cf',
          addressLine1: '400 Linden Oaks',
          addressLine2: 'Rochester, NY 14625-2818',
          city: 'Rochester',
          country: Countries.US,
          countryOfBirth: Countries.US,
          countryOfNationality: Countries.US,
          createdOn: '2021-06-08T16:21:54Z',
          dateOfBirth: '1991-04-13T00:00:00Z',
          email: 'PQTESTEMAIL+Frankie_Stoltenberg@GMAIL.COM',
          firstName: 'Kevon',
          gender: Genders.MALE,
          governmentId: '000000000',
          language: Languages.EnUS,
          lastName: 'Waelchi',
          mobileNumber: '+1 585-987-6543',
          mobileNumberCountry: Countries.US,
          phoneNumber: '+1 585-987-6543',
          phoneNumberCountry: Countries.US,
          postalCode: '14625',
          programUserId: 'Lydia_Jacobi13',
          region: 'NY',
          status: UserStatuses.ACTIVE,
          userType: UserTypes.INDIVIDUAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-b26db8d1-ebb1-4367-aad4-3ffb6f0f17cf',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'user-61b12c1f-7cff-42e3-9c56-09ba2b08d2ed',
          addressLine1: '4179 BUFFALO ROAD',
          businessAddressLine1: '400 Linden Oaks',
          businessAddressType: Addresses.Business,
          businessCity: 'Rochester',
          businessCountry: Countries.US,
          businessName: 'Api V2 Company LLC',
          businessPostalCode: '14625',
          businessRegion: 'NY',
          city: 'NORTH CHILI',
          country: Countries.US,
          countryOfBirth: Countries.US,
          countryOfNationality: Countries.US,
          createdOn: '2021-06-08T16:36:05Z',
          dateOfBirth: '1991-04-13T00:00:00Z',
          email: 'PQTESTEMAIL+Helena.Skiles24@GMAIL.COM',
          firstName: 'Westley',
          gender: Genders.MALE,
          governmentId: '000000000',
          language: Languages.EnUS,
          lastName: 'Westley',
          mobileNumber: '+1 585-987-6543',
          mobileNumberCountry: Countries.US,
          phoneNumber: '+1 585-987-6543',
          phoneNumberCountry: Countries.US,
          postalCode: '14514',
          programUserId: 'Nicholas94',
          region: 'NY',
          status: UserStatuses.ACTIVE,
          userType: UserTypes.BUSINESS,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-61b12c1f-7cff-42e3-9c56-09ba2b08d2ed',
              params: {
                rel: 'self',
              },
            }
          ],
        }
      ],
      meta: {
        pageNo: '1',
        pageSize: '5',
        pageCount: '124',
        recordCount: '618',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users?pageSize=5&page=1',
          params: {
            rel: 'self',
          },
        }
      ],
    };
    (expected.payload ?? [])[0].premiseNumber = '400';
    (expected.payload ?? [])[1].premiseNumber = '400';
    (expected.payload ?? [])[2].premiseNumber = '400';
    (expected.payload ?? [])[3].premiseNumber = '400';
    (expected.payload ?? [])[4].businessOperatingName = 'Api V2 Company LLC';
    (expected.payload ?? [])[4].businessRegistrationCountry = 'US';
    (expected.payload ?? [])[4].businessRegistrationRegion = 'NY';
    (expected.payload ?? [])[4].premiseNumber = '400';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test List Users1', async () => {
    const page = 1;

    const pageSize = 20;

    const filter = 'string';

    const sort = 'string';

    const language = Languages.EnUS;

    const response = await makeApiCall(
      () => controller.listUsers(page, pageSize, filter, sort, language)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: UserListResult = {
      payload: [
        {
          token: 'user-19c60cc6-71c3-4db0-9092-4d422410c87e',
          addressLine1: '400 Linden Oaks',
          addressLine2: 'Rochester, NY 14625-2818',
          city: 'Rochester',
          country: Countries.US,
          countryOfBirth: Countries.US,
          countryOfNationality: Countries.US,
          createdOn: '2021-06-07T21:23:41Z',
          dateOfBirth: '1991-04-13T00:00:00Z',
          email: 'PQTESTEMAIL+Caden_Aufderhar@GMAIL.COM',
          firstName: 'Susie',
          gender: Genders.MALE,
          language: Languages.EnUS,
          lastName: 'Fadel',
          mobileNumber: '+1 585-987-6543',
          mobileNumberCountry: Countries.US,
          phoneNumber: '+1 585-987-6543',
          phoneNumberCountry: Countries.US,
          postalCode: '14625',
          programUserId: 'Haley_Ryan',
          region: 'NY',
          status: UserStatuses.ACTIVE,
          userType: UserTypes.INDIVIDUAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-19c60cc6-71c3-4db0-9092-4d422410c87e',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'user-2d926d31-a609-40e1-b28a-a32e0aeb6a79',
          addressLine1: '400 Linden Oaks',
          addressLine2: 'Rochester, NY 14625-2818',
          city: 'Rochester',
          country: Countries.US,
          countryOfBirth: Countries.US,
          countryOfNationality: Countries.US,
          createdOn: '2021-06-08T16:04:54Z',
          dateOfBirth: '1991-04-13T00:00:00Z',
          email: 'PQTESTEMAIL+Milton_Cronin9@GMAIL.COM',
          firstName: 'Alycia',
          gender: Genders.MALE,
          language: Languages.EnUS,
          lastName: 'McLaughlin',
          mobileNumber: '+1 585-987-6543',
          mobileNumberCountry: Countries.US,
          phoneNumber: '+1 585-987-6543',
          phoneNumberCountry: Countries.US,
          postalCode: '14625',
          programUserId: 'Elliot.Sawayn',
          region: 'NY',
          status: UserStatuses.ACTIVE,
          userType: UserTypes.INDIVIDUAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-2d926d31-a609-40e1-b28a-a32e0aeb6a79',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'user-80df50a2-3cc8-462d-87c8-cf3e266994c8',
          addressLine1: '400 Linden Oaks',
          addressLine2: 'Rochester, NY 14625-2818',
          city: 'Rochester',
          country: Countries.US,
          countryOfBirth: Countries.US,
          countryOfNationality: Countries.US,
          createdOn: '2021-06-08T16:13:53Z',
          dateOfBirth: '1991-04-13T00:00:00Z',
          email: 'PQTESTEMAIL+Meta50@GMAIL.COM',
          firstName: 'Trisha',
          gender: Genders.MALE,
          governmentId: '000000000',
          language: Languages.EnUS,
          lastName: 'Leffler',
          mobileNumber: '+1 585-987-6543',
          mobileNumberCountry: Countries.US,
          phoneNumber: '+1 585-987-6543',
          phoneNumberCountry: Countries.US,
          postalCode: '14625',
          programUserId: 'Nona49',
          region: 'NY',
          status: UserStatuses.ACTIVE,
          userType: UserTypes.INDIVIDUAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-80df50a2-3cc8-462d-87c8-cf3e266994c8',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'user-b26db8d1-ebb1-4367-aad4-3ffb6f0f17cf',
          addressLine1: '400 Linden Oaks',
          addressLine2: 'Rochester, NY 14625-2818',
          city: 'Rochester',
          country: Countries.US,
          countryOfBirth: Countries.US,
          countryOfNationality: Countries.US,
          createdOn: '2021-06-08T16:21:54Z',
          dateOfBirth: '1991-04-13T00:00:00Z',
          email: 'PQTESTEMAIL+Frankie_Stoltenberg@GMAIL.COM',
          firstName: 'Kevon',
          gender: Genders.MALE,
          governmentId: '000000000',
          language: Languages.EnUS,
          lastName: 'Waelchi',
          mobileNumber: '+1 585-987-6543',
          mobileNumberCountry: Countries.US,
          phoneNumber: '+1 585-987-6543',
          phoneNumberCountry: Countries.US,
          postalCode: '14625',
          programUserId: 'Lydia_Jacobi13',
          region: 'NY',
          status: UserStatuses.ACTIVE,
          userType: UserTypes.INDIVIDUAL,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-b26db8d1-ebb1-4367-aad4-3ffb6f0f17cf',
              params: {
                rel: 'self',
              },
            }
          ],
        },
        {
          token: 'user-61b12c1f-7cff-42e3-9c56-09ba2b08d2ed',
          addressLine1: '4179 BUFFALO ROAD',
          businessAddressLine1: '400 Linden Oaks',
          businessAddressType: Addresses.Business,
          businessCity: 'Rochester',
          businessCountry: Countries.US,
          businessName: 'Api V2 Company LLC',
          businessPostalCode: '14625',
          businessRegion: 'NY',
          city: 'NORTH CHILI',
          country: Countries.US,
          countryOfBirth: Countries.US,
          countryOfNationality: Countries.US,
          createdOn: '2021-06-08T16:36:05Z',
          dateOfBirth: '1991-04-13T00:00:00Z',
          email: 'PQTESTEMAIL+Helena.Skiles24@GMAIL.COM',
          firstName: 'Westley',
          gender: Genders.MALE,
          governmentId: '000000000',
          language: Languages.EnUS,
          lastName: 'Westley',
          mobileNumber: '+1 585-987-6543',
          mobileNumberCountry: Countries.US,
          phoneNumber: '+1 585-987-6543',
          phoneNumberCountry: Countries.US,
          postalCode: '14514',
          programUserId: 'Nicholas94',
          region: 'NY',
          status: UserStatuses.ACTIVE,
          userType: UserTypes.BUSINESS,
          links: [
            {
              href: 'https://api.sandbox.payquicker.io/api/v2/users/user-61b12c1f-7cff-42e3-9c56-09ba2b08d2ed',
              params: {
                rel: 'self',
              },
            }
          ],
        }
      ],
      meta: {
        pageNo: '1',
        pageSize: '5',
        pageCount: '124',
        recordCount: '618',
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users?pageSize=5&page=1',
          params: {
            rel: 'self',
          },
        }
      ],
    };
    (expected.payload ?? [])[0].premiseNumber = '400';
    (expected.payload ?? [])[1].premiseNumber = '400';
    (expected.payload ?? [])[2].premiseNumber = '400';
    (expected.payload ?? [])[3].premiseNumber = '400';
    (expected.payload ?? [])[4].businessOperatingName = 'Api V2 Company LLC';
    (expected.payload ?? [])[4].businessRegistrationCountry = 'US';
    (expected.payload ?? [])[4].businessRegistrationRegion = 'NY';
    (expected.payload ?? [])[4].premiseNumber = '400';

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Create User', async () => {
    const body: CreateOrUpdateUser = {
    };
    body['CURRENCY'] = 'USD';
    body['PROGRAMUSERID'] = 'Jarrell_Sauer';
    body['EMAIL'] = 'PQTESTEMAIL+Viviane.Legros20@GMAIL.COM';
    body['FIRSTNAME'] = 'Amari';
    body['LASTNAME'] = 'Rippin';
    body['DATEOFBIRTH'] = '1991-04-13';
    body['BUSINESSCONTACTROLE'] = 'SW ENGINEER';
    body['GOVERNMENTIDTYPE'] = 'SSN';
    body['GOVERNMENTID'] = '000000000';
    body['OCCUPATIONTITLE'] = 'TESTER';
    body['OCCUPATIONTYPE'] = 'GOVERNMENT';
    body['TAXRESIDENTSTATUS'] = 'PREFER_NOT_TO_ANSWER';
    body['PHONENUMBER'] = '+15859876543';
    body['MOBILENUMBER'] = '+15859876543';
    body['PHONENUMBERCOUNTRY'] = 'US';
    body['MOBILENUMBERCOUNTRY'] = 'US';
    body['ADDRESSLINE1'] = '400 Linden Oaks';
    body['ADDRESSLINE2'] = '';
    body['MAILINGADDRESSLINE1'] = '123 Emory Lane';
    body['MAILINGCOUNTRY'] = 'US';
    body['MAILINGCITY'] = 'Rochester';
    body['MAILINGREGION'] = 'NY';
    body['MAILINGPOSTALCODE'] = '14625';
    body['BUSINESSADDRESSLINE1'] = '99 Office Park';
    body['BUSINESSADDRESSLINE2'] = 'Suite 293';
    body['BUSINESSCOUNTRY'] = 'US';
    body['BUSINESSCITY'] = 'Modesto';
    body['BUSINESSREGION'] = 'CA';
    body['BUSINESSPOSTALCODE'] = '99785';
    body['CITY'] = 'Rochester';
    body['REGION'] = 'NY';
    body['COUNTRY'] = 'US';
    body['POSTALCODE'] = '14625';
    body['PREMISENUMBER'] = '';
    body['ADDRESSTYPE'] = 'RESIDENTIAL';
    body['EMPLOYERID'] = '1';
    body['GENDER'] = 'MALE';
    body['USERTYPE'] = 'INDIVIDUAL';
    body['LANGUAGE'] = 'EN-US';
    body['COUNTRYOFBIRTH'] = 'US';
    body['COUNTRYOFNATIONALITY'] = 'US';
    body['PROGRAMTOKEN'] = 'prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb';
    body['PrimaryUserToken'] = 'user-35372005-a9a3-41ae-ba46-a39cf944726d';

    const response = await makeApiCall(() => controller.createUser(body));

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: UserResult = {
      token: 'user-91acd009-36d5-40d9-b8b1-39a3704b577e',
      addressLine1: '4179 BUFFALO ROAD',
      businessAddressLine1: '99 Office Park',
      businessAddressLine2: 'Suite 293',
      businessAddressType: Addresses.Business,
      businessCity: 'Modesto',
      businessContactRole: BusinessContactRoles.OTHER,
      businessCountry: Countries.US,
      businessName: 'Api V2 Company LLC',
      businessPostalCode: '99700',
      businessRegion: 'CA',
      city: 'NORTH CHILI',
      country: Countries.US,
      countryOfBirth: Countries.US,
      countryOfNationality: Countries.US,
      createdOn: '2022-04-08T19:44:16Z',
      currency: Currencies.USD,
      dateOfBirth: '1991-04-13T00:00:00Z',
      email: 'PQTESTEMAIL+Emanuel_Carroll@GMAIL.COM',
      employerId: '1',
      firstName: 'Timothy',
      gender: Genders.MALE,
      governmentId: '111111111',
      governmentIdType: GovernmentIds.SSN,
      language: Languages.EnUS,
      lastName: 'Mueller',
      mailingAddressLine1: '128 Maple Lane',
      mailingCity: 'Rochester',
      mailingCountry: Countries.US,
      mailingPostalCode: '14625',
      mailingRegion: 'NY',
      mobileNumber: '+15859876543',
      mobileNumberCountry: Countries.US,
      occupationTitle: 'TESTER',
      occupationType: Occupations.GOVERNMENT,
      phoneNumber: '+15859876543',
      phoneNumberCountry: Countries.US,
      postalCode: '14514',
      programUserId: 'Kaylee.Howe8',
      region: 'NY',
      taxResidentStatus: TaxResidentStatuses.YES,
      userType: UserTypes.INDIVIDUAL,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-91acd009-36d5-40d9-b8b1-39a3704b577e',
          params: {
            rel: 'self',
          },
        }
      ],
      meta: {
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Create User1', async () => {
    const body: CreateOrUpdateUser = {
    };
    body['CURRENCY'] = 'USD';
    body['PROGRAMUSERID'] = 'Jarrell_Sauer';
    body['EMAIL'] = 'PQTESTEMAIL+Viviane.Legros20@GMAIL.COM';
    body['FIRSTNAME'] = 'Amari';
    body['LASTNAME'] = 'Rippin';
    body['DATEOFBIRTH'] = '1991-04-13';
    body['BUSINESSCONTACTROLE'] = 'SW ENGINEER';
    body['GOVERNMENTIDTYPE'] = 'SSN';
    body['GOVERNMENTID'] = '000000000';
    body['OCCUPATIONTITLE'] = 'TESTER';
    body['OCCUPATIONTYPE'] = 'GOVERNMENT';
    body['TAXRESIDENTSTATUS'] = 'PREFER_NOT_TO_ANSWER';
    body['PHONENUMBER'] = '+15859876543';
    body['MOBILENUMBER'] = '+15859876543';
    body['PHONENUMBERCOUNTRY'] = 'US';
    body['MOBILENUMBERCOUNTRY'] = 'US';
    body['ADDRESSLINE1'] = '400 Linden Oaks';
    body['ADDRESSLINE2'] = '';
    body['MAILINGADDRESSLINE1'] = '123 Emory Lane';
    body['MAILINGCOUNTRY'] = 'US';
    body['MAILINGCITY'] = 'Rochester';
    body['MAILINGREGION'] = 'NY';
    body['MAILINGPOSTALCODE'] = '14625';
    body['BUSINESSADDRESSLINE1'] = '99 Office Park';
    body['BUSINESSADDRESSLINE2'] = 'Suite 293';
    body['BUSINESSCOUNTRY'] = 'US';
    body['BUSINESSCITY'] = 'Modesto';
    body['BUSINESSREGION'] = 'CA';
    body['BUSINESSPOSTALCODE'] = '99785';
    body['CITY'] = 'Rochester';
    body['REGION'] = 'NY';
    body['COUNTRY'] = 'US';
    body['POSTALCODE'] = '14625';
    body['PREMISENUMBER'] = '';
    body['ADDRESSTYPE'] = 'RESIDENTIAL';
    body['EMPLOYERID'] = '1';
    body['GENDER'] = 'MALE';
    body['USERTYPE'] = 'INDIVIDUAL';
    body['LANGUAGE'] = 'EN-US';
    body['COUNTRYOFBIRTH'] = 'US';
    body['COUNTRYOFNATIONALITY'] = 'US';
    body['PROGRAMTOKEN'] = 'prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb';
    body['PrimaryUserToken'] = 'user-35372005-a9a3-41ae-ba46-a39cf944726d';

    const response = await makeApiCall(() => controller.createUser(body));

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: UserResult = {
      token: 'user-91acd009-36d5-40d9-b8b1-39a3704b577e',
      addressLine1: '4179 BUFFALO ROAD',
      businessAddressLine1: '99 Office Park',
      businessAddressLine2: 'Suite 293',
      businessAddressType: Addresses.Business,
      businessCity: 'Modesto',
      businessContactRole: BusinessContactRoles.OTHER,
      businessCountry: Countries.US,
      businessName: 'Api V2 Company LLC',
      businessPostalCode: '99700',
      businessRegion: 'CA',
      city: 'NORTH CHILI',
      country: Countries.US,
      countryOfBirth: Countries.US,
      countryOfNationality: Countries.US,
      createdOn: '2022-04-08T19:44:16Z',
      currency: Currencies.USD,
      dateOfBirth: '1991-04-13T00:00:00Z',
      email: 'PQTESTEMAIL+Emanuel_Carroll@GMAIL.COM',
      employerId: '1',
      firstName: 'Timothy',
      gender: Genders.MALE,
      governmentId: '111111111',
      governmentIdType: GovernmentIds.SSN,
      language: Languages.EnUS,
      lastName: 'Mueller',
      mailingAddressLine1: '128 Maple Lane',
      mailingCity: 'Rochester',
      mailingCountry: Countries.US,
      mailingPostalCode: '14625',
      mailingRegion: 'NY',
      mobileNumber: '+15859876543',
      mobileNumberCountry: Countries.US,
      occupationTitle: 'TESTER',
      occupationType: Occupations.GOVERNMENT,
      phoneNumber: '+15859876543',
      phoneNumberCountry: Countries.US,
      postalCode: '14514',
      programUserId: 'Kaylee.Howe8',
      region: 'NY',
      taxResidentStatus: TaxResidentStatuses.YES,
      userType: UserTypes.INDIVIDUAL,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-91acd009-36d5-40d9-b8b1-39a3704b577e',
          params: {
            rel: 'self',
          },
        }
      ],
      meta: {
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Update User', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const body: CreateOrUpdateUser = {
    };
    body['CURRENCY'] = 'USD';
    body['PROGRAMUSERID'] = 'Jarrell_Sauer';
    body['EMAIL'] = 'PQTESTEMAIL+Viviane.Legros20@GMAIL.COM';
    body['FIRSTNAME'] = 'Amari';
    body['LASTNAME'] = 'Rippin';
    body['DATEOFBIRTH'] = '1991-04-13';
    body['BUSINESSCONTACTROLE'] = 'SW ENGINEER';
    body['GOVERNMENTIDTYPE'] = 'SSN';
    body['GOVERNMENTID'] = '000000000';
    body['OCCUPATIONTITLE'] = 'TESTER';
    body['OCCUPATIONTYPE'] = 'GOVERNMENT';
    body['TAXRESIDENTSTATUS'] = 'PREFER_NOT_TO_ANSWER';
    body['PHONENUMBER'] = '+15859876543';
    body['MOBILENUMBER'] = '+15859876543';
    body['PHONENUMBERCOUNTRY'] = 'US';
    body['MOBILENUMBERCOUNTRY'] = 'US';
    body['ADDRESSLINE1'] = '400 Linden Oaks';
    body['ADDRESSLINE2'] = '';
    body['MAILINGADDRESSLINE1'] = '123 Emory Lane';
    body['MAILINGCOUNTRY'] = 'US';
    body['MAILINGCITY'] = 'Rochester';
    body['MAILINGREGION'] = 'NY';
    body['MAILINGPOSTALCODE'] = '14625';
    body['BUSINESSADDRESSLINE1'] = '99 Office Park';
    body['BUSINESSADDRESSLINE2'] = 'Suite 293';
    body['BUSINESSCOUNTRY'] = 'US';
    body['BUSINESSCITY'] = 'Modesto';
    body['BUSINESSREGION'] = 'CA';
    body['BUSINESSPOSTALCODE'] = '99785';
    body['CITY'] = 'Rochester';
    body['REGION'] = 'NY';
    body['COUNTRY'] = 'US';
    body['POSTALCODE'] = '14625';
    body['PREMISENUMBER'] = '';
    body['ADDRESSTYPE'] = 'RESIDENTIAL';
    body['EMPLOYERID'] = '1';
    body['GENDER'] = 'MALE';
    body['USERTYPE'] = 'INDIVIDUAL';
    body['LANGUAGE'] = 'EN-US';
    body['COUNTRYOFBIRTH'] = 'US';
    body['COUNTRYOFNATIONALITY'] = 'US';
    body['PROGRAMTOKEN'] = 'prog-6a272eca-9487-d83a-c9e4-8df8c9a7f6eb';
    body['PrimaryUserToken'] = 'user-35372005-a9a3-41ae-ba46-a39cf944726d';

    const response = await makeApiCall(
      () => controller.updateUser(userToken, body)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: UserResult = {
      token: 'user-91acd009-36d5-40d9-b8b1-39a3704b577e',
      addressLine1: '4179 BUFFALO ROAD',
      businessAddressLine1: '99 Office Park',
      businessAddressLine2: 'Suite 293',
      businessAddressType: Addresses.Business,
      businessCity: 'Modesto',
      businessContactRole: BusinessContactRoles.OTHER,
      businessCountry: Countries.US,
      businessName: 'Api V2 Company LLC',
      businessPostalCode: '99700',
      businessRegion: 'CA',
      city: 'NORTH CHILI',
      country: Countries.US,
      countryOfBirth: Countries.US,
      countryOfNationality: Countries.US,
      createdOn: '2022-04-08T19:44:16Z',
      currency: Currencies.USD,
      dateOfBirth: '1991-04-13T00:00:00Z',
      email: 'PQTESTEMAIL+Emanuel_Carroll@GMAIL.COM',
      employerId: '1',
      firstName: 'Timothy',
      gender: Genders.MALE,
      governmentId: '111111111',
      governmentIdType: GovernmentIds.SSN,
      language: Languages.EnUS,
      lastName: 'Mueller',
      mailingAddressLine1: '128 Maple Lane',
      mailingCity: 'Rochester',
      mailingCountry: Countries.US,
      mailingPostalCode: '14625',
      mailingRegion: 'NY',
      mobileNumber: '+15859876543',
      mobileNumberCountry: Countries.US,
      occupationTitle: 'TESTER',
      occupationType: Occupations.GOVERNMENT,
      phoneNumber: '+15859876543',
      phoneNumberCountry: Countries.US,
      postalCode: '14514',
      programUserId: 'Kaylee.Howe8',
      region: 'NY',
      taxResidentStatus: TaxResidentStatuses.YES,
      userType: UserTypes.INDIVIDUAL,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-91acd009-36d5-40d9-b8b1-39a3704b577e',
          params: {
            rel: 'self',
          },
        }
      ],
      meta: {
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retrieve User', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const response = await makeApiCall(
      () => controller.retrieveUser(userToken)
    );

    expect(response.statusCode).toBe(200);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: UserResult = {
      token: 'user-91acd009-36d5-40d9-b8b1-39a3704b577e',
      addressLine1: '4179 BUFFALO ROAD',
      businessAddressLine1: '99 Office Park',
      businessAddressLine2: 'Suite 293',
      businessAddressType: Addresses.Business,
      businessCity: 'Modesto',
      businessContactRole: BusinessContactRoles.OTHER,
      businessCountry: Countries.US,
      businessName: 'Api V2 Company LLC',
      businessPostalCode: '99700',
      businessRegion: 'CA',
      city: 'NORTH CHILI',
      country: Countries.US,
      countryOfBirth: Countries.US,
      countryOfNationality: Countries.US,
      createdOn: '2022-04-08T19:44:16Z',
      currency: Currencies.USD,
      dateOfBirth: '1991-04-13T00:00:00Z',
      email: 'PQTESTEMAIL+Emanuel_Carroll@GMAIL.COM',
      employerId: '1',
      firstName: 'Timothy',
      gender: Genders.MALE,
      governmentId: '111111111',
      governmentIdType: GovernmentIds.SSN,
      language: Languages.EnUS,
      lastName: 'Mueller',
      mailingAddressLine1: '128 Maple Lane',
      mailingCity: 'Rochester',
      mailingCountry: Countries.US,
      mailingPostalCode: '14625',
      mailingRegion: 'NY',
      mobileNumber: '+15859876543',
      mobileNumberCountry: Countries.US,
      occupationTitle: 'TESTER',
      occupationType: Occupations.GOVERNMENT,
      phoneNumber: '+15859876543',
      phoneNumberCountry: Countries.US,
      postalCode: '14514',
      programUserId: 'Kaylee.Howe8',
      region: 'NY',
      taxResidentStatus: TaxResidentStatuses.YES,
      userType: UserTypes.INDIVIDUAL,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-91acd009-36d5-40d9-b8b1-39a3704b577e',
          params: {
            rel: 'self',
          },
        }
      ],
      meta: {
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });

  it('should Test Retrieve User1', async () => {
    const userToken = 'user-2bbfc967-d12e-4647-a887-d905172fb4bc';

    const response = await makeApiCall(
      () => controller.retrieveUser(userToken)
    );

    expect(response.statusCode).toBe(201);

    const expectedHeaders = { 'Content-Type': ['application/json', true] };

    expectHeadersToMatch(response.headers, expectedHeaders);

    const expected: UserResult = {
      token: 'user-91acd009-36d5-40d9-b8b1-39a3704b577e',
      addressLine1: '4179 BUFFALO ROAD',
      businessAddressLine1: '99 Office Park',
      businessAddressLine2: 'Suite 293',
      businessAddressType: Addresses.Business,
      businessCity: 'Modesto',
      businessContactRole: BusinessContactRoles.OTHER,
      businessCountry: Countries.US,
      businessName: 'Api V2 Company LLC',
      businessPostalCode: '99700',
      businessRegion: 'CA',
      city: 'NORTH CHILI',
      country: Countries.US,
      countryOfBirth: Countries.US,
      countryOfNationality: Countries.US,
      createdOn: '2022-04-08T19:44:16Z',
      currency: Currencies.USD,
      dateOfBirth: '1991-04-13T00:00:00Z',
      email: 'PQTESTEMAIL+Emanuel_Carroll@GMAIL.COM',
      employerId: '1',
      firstName: 'Timothy',
      gender: Genders.MALE,
      governmentId: '111111111',
      governmentIdType: GovernmentIds.SSN,
      language: Languages.EnUS,
      lastName: 'Mueller',
      mailingAddressLine1: '128 Maple Lane',
      mailingCity: 'Rochester',
      mailingCountry: Countries.US,
      mailingPostalCode: '14625',
      mailingRegion: 'NY',
      mobileNumber: '+15859876543',
      mobileNumberCountry: Countries.US,
      occupationTitle: 'TESTER',
      occupationType: Occupations.GOVERNMENT,
      phoneNumber: '+15859876543',
      phoneNumberCountry: Countries.US,
      postalCode: '14514',
      programUserId: 'Kaylee.Howe8',
      region: 'NY',
      taxResidentStatus: TaxResidentStatuses.YES,
      userType: UserTypes.INDIVIDUAL,
      links: [
        {
          href: 'https://api.sandbox.payquicker.io/api/v2/users/user-91acd009-36d5-40d9-b8b1-39a3704b577e',
          params: {
            rel: 'self',
          },
        }
      ],
      meta: {
        timezone: 'GMT',
        requestRef: 'request-reference-value',
      },
    };

    expect(response.result).not.toBeNull();
    expectMatchingWithOptions(
      expected,
      response.result,
      { allowExtra: true, isOrdered: false, checkValues: false }
    );
  });
});
