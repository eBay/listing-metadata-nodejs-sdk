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

const ALLOWED_HOSTS: readonly string[] = [
  "api.ebay.com",
  "api.sandbox.ebay.com",
  "apim.ebay.com",
  "apim.sandbox.ebay.com",
  "apiz.ebay.com",
  "apiz.sandbox.ebay.com",
  "graphqlapi.sandbox.ebay.com",
];

function validateUrl(url: string, allowedHosts: readonly string[]): void {
  let host: string;
  try {
    host = new URL(url).hostname;
  } catch (error) {
    throw new Error(`Invalid URL format: ${url}`, { cause: error });
  }
  if (!allowedHosts.includes(host)) {
    throw new Error(`Invalid host: ${host}. Must be one of: ${allowedHosts.join(", ")}`);
  }
}

/** Main facade for the Listing Metadata SDK. */
export class ListingMetadataClient {
  readonly catalog: CatalogClient;
  readonly charity: CharityClient;
  readonly metadata: MetadataClient;
  readonly taxonomy: TaxonomyClient;

  constructor(config?: ListingMetadataConfiguration) {
    const merged: Required<ListingMetadataConfiguration> = { ...DEFAULT_CONFIG, ...config };
    const allowedHosts = [...ALLOWED_HOSTS, ...merged.allowedHosts];
    validateUrl(merged.catalogBaseUrl, allowedHosts);
    validateUrl(merged.charityBaseUrl, allowedHosts);
    validateUrl(merged.metadataBaseUrl, allowedHosts);
    validateUrl(merged.taxonomyBaseUrl, allowedHosts);
    const auth = new KiotaAuthProvider(merged);
    this.catalog = new CatalogClient(merged, auth);
    this.charity = new CharityClient(merged, auth);
    this.metadata = new MetadataClient(merged, auth);
    this.taxonomy = new TaxonomyClient(merged, auth);
  }

  /**
   * Releases held resources. fetch-based clients keep no connection pool, so this is a
   * no-op; it exists so callers can share lifecycle code with the Java and Python SDKs.
   */
  async close(): Promise<void> {
    return Promise.resolve();
  }
}
