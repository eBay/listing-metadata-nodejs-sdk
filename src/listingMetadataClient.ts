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

import { assertTrustedUrl } from "./configuration/allowedHosts.js";
import { CatalogClient, CharityClient, MetadataClient, TaxonomyClient } from "./clients/rest/index.js";
import { KiotaAuthProvider } from "./configuration/kiotaAuthProvider.js";
import { RequestOptions } from "./configuration/requestOptions.js";
import type { ListingMetadataConfiguration } from "./configuration/listingMetadataConfiguration.js";

const DEFAULT_CONFIG: Required<ListingMetadataConfiguration> = {
  accessToken: "",
  allowedHosts: [],
  defaultRequestOptions: new RequestOptions(),
  catalogBaseUrl: "https://api.ebay.com/commerce/catalog/v1_beta",
  charityBaseUrl: "https://api.ebay.com/commerce/charity/v1",
  metadataBaseUrl: "https://api.ebay.com/sell/metadata/v1",
  taxonomyBaseUrl: "https://api.ebay.com/commerce/taxonomy/v1",
};

/** Main facade for the Listing Metadata SDK. */
export class ListingMetadataClient {
  readonly catalog: CatalogClient;
  readonly charity: CharityClient;
  readonly metadata: MetadataClient;
  readonly taxonomy: TaxonomyClient;

  constructor(config?: ListingMetadataConfiguration) {
    const { accessToken: providedToken, ...configWithoutToken } = config ?? {};
    const merged: Required<ListingMetadataConfiguration> = {
      ...DEFAULT_CONFIG,
      ...configWithoutToken,
    };
    Object.defineProperty(merged, "accessToken", {
      value: providedToken ?? "",
      enumerable: false,
      writable: true,
      configurable: true,
    });
    Object.defineProperty(merged, "toJSON", {
      enumerable: false,
      value: () => {
        const safe: Record<string, unknown> = {};
        for (const key of Object.keys(merged)) {
          if (key !== "accessToken") {
            safe[key] = merged[key as keyof typeof merged];
          }
        }
        return safe;
      },
    });
    assertTrustedUrl(merged.catalogBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.charityBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.metadataBaseUrl, merged.allowedHosts);
    assertTrustedUrl(merged.taxonomyBaseUrl, merged.allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.catalog = new CatalogClient(merged, auth);
    this.charity = new CharityClient(merged, auth);
    this.metadata = new MetadataClient(merged, auth);
    this.taxonomy = new TaxonomyClient(merged, auth);
  }
}
