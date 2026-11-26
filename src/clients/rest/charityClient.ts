// Copyright 2026 eBay Inc.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

import { GeneratedRestClient } from "./generatedRestClient.js";
import { assertTrustedUrl } from "../../configuration/allowedHosts.js";
import type { KiotaAuthProvider } from "../../configuration/kiotaAuthProvider.js";
import type { RequestOptions } from "../../configuration/requestOptions.js";
import type { ListingMetadataConfiguration } from "../../configuration/listingMetadataConfiguration.js";
import {
  createClient as createHeyApiClient,
  createConfig as createHeyApiConfig,
  type Client as HeyApiClient,
} from "../../generated/charity/client/index.js";
import {
  getCharityOrg,
  getCharityOrgs,
  type GetCharityOrgData,
  type GetCharityOrgsData,
} from "../../generated/charity/index.js";

/** Typed charity REST wrapper. One method per operationId over the generated hey-api client. */
export class CharityClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: ListingMetadataConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.charityBaseUrl ?? "https://api.ebay.com/commerce/charity/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getCharityOrg(
    charityOrgId: NonNullable<GetCharityOrgData["path"]>["charity_org_id"],
    xEbayCMarketplaceId: NonNullable<GetCharityOrgData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCharityOrg({
        client: this.client,
        throwOnError: true,
        path: { charity_org_id: charityOrgId },
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getCharityOrgs(
    xEbayCMarketplaceId: NonNullable<GetCharityOrgsData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query?: GetCharityOrgsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCharityOrgs({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }
}
