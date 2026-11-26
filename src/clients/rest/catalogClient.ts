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
} from "../../generated/catalog/client/index.js";
import {
  getProduct,
  search,
  type GetProductData,
  type SearchData,
} from "../../generated/catalog/index.js";

/** Typed catalog REST wrapper. One method per operationId over the generated hey-api client. */
export class CatalogClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: ListingMetadataConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.catalogBaseUrl ?? "https://api.ebay.com/commerce/catalog/v1_beta";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getProduct(
    epid: NonNullable<GetProductData["path"]>["epid"],
    xEbayCMarketplaceId?: NonNullable<GetProductData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getProduct({
        client: this.client,
        throwOnError: true,
        path: { epid },
        headers: { ...this.headers(accessToken, requestOptions), ...(xEbayCMarketplaceId === undefined ? {} : { "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId }) },
      })
    );
  }

  async search(
    xEbayCMarketplaceId?: NonNullable<SearchData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    query?: SearchData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      search({
        client: this.client,
        throwOnError: true,
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(xEbayCMarketplaceId === undefined ? {} : { "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId }) },
      })
    );
  }
}
