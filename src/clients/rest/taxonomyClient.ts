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
} from "../../generated/taxonomy/client/index.js";
import {
  fetchItemAspects,
  getDefaultCategoryTreeId,
  getCategoryTree,
  getCategorySubtree,
  getCategorySuggestions,
  getItemAspectsForCategory,
  getCompatibilityProperties,
  getCompatibilityPropertyValues,
  getExpiredCategories,
  type FetchItemAspectsData,
  type GetDefaultCategoryTreeIdData,
  type GetCategoryTreeData,
  type GetCategorySubtreeData,
  type GetCategorySuggestionsData,
  type GetItemAspectsForCategoryData,
  type GetCompatibilityPropertiesData,
  type GetCompatibilityPropertyValuesData,
  type GetExpiredCategoriesData,
} from "../../generated/taxonomy/index.js";

/** Typed taxonomy REST wrapper. One method per operationId over the generated hey-api client. */
export class TaxonomyClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: ListingMetadataConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.taxonomyBaseUrl ?? "https://api.ebay.com/commerce/taxonomy/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async fetchItemAspects(
    categoryTreeId: NonNullable<FetchItemAspectsData["path"]>["category_tree_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      fetchItemAspects({
        client: this.client,
        throwOnError: true,
        path: { category_tree_id: categoryTreeId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getDefaultCategoryTreeId(
    query: GetDefaultCategoryTreeIdData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getDefaultCategoryTreeId({
        client: this.client,
        throwOnError: true,
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getCategoryTree(
    categoryTreeId: NonNullable<GetCategoryTreeData["path"]>["category_tree_id"],
    acceptEncoding?: NonNullable<GetCategoryTreeData["headers"]>["Accept-Encoding"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCategoryTree({
        client: this.client,
        throwOnError: true,
        path: { category_tree_id: categoryTreeId },
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptEncoding === undefined ? {} : { "Accept-Encoding": acceptEncoding }) },
      })
    );
  }

  async getCategorySubtree(
    categoryTreeId: NonNullable<GetCategorySubtreeData["path"]>["category_tree_id"],
    query: GetCategorySubtreeData["query"],
    acceptEncoding?: NonNullable<GetCategorySubtreeData["headers"]>["Accept-Encoding"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCategorySubtree({
        client: this.client,
        throwOnError: true,
        path: { category_tree_id: categoryTreeId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptEncoding === undefined ? {} : { "Accept-Encoding": acceptEncoding }) },
      })
    );
  }

  async getCategorySuggestions(
    categoryTreeId: NonNullable<GetCategorySuggestionsData["path"]>["category_tree_id"],
    query: GetCategorySuggestionsData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCategorySuggestions({
        client: this.client,
        throwOnError: true,
        path: { category_tree_id: categoryTreeId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getItemAspectsForCategory(
    categoryTreeId: NonNullable<GetItemAspectsForCategoryData["path"]>["category_tree_id"],
    query: GetItemAspectsForCategoryData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getItemAspectsForCategory({
        client: this.client,
        throwOnError: true,
        path: { category_tree_id: categoryTreeId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getCompatibilityProperties(
    categoryTreeId: NonNullable<GetCompatibilityPropertiesData["path"]>["category_tree_id"],
    query: GetCompatibilityPropertiesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCompatibilityProperties({
        client: this.client,
        throwOnError: true,
        path: { category_tree_id: categoryTreeId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getCompatibilityPropertyValues(
    categoryTreeId: NonNullable<GetCompatibilityPropertyValuesData["path"]>["category_tree_id"],
    query: GetCompatibilityPropertyValuesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCompatibilityPropertyValues({
        client: this.client,
        throwOnError: true,
        path: { category_tree_id: categoryTreeId },
        query,
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getExpiredCategories(
    categoryTreeId: NonNullable<GetExpiredCategoriesData["path"]>["category_tree_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getExpiredCategories({
        client: this.client,
        throwOnError: true,
        path: { category_tree_id: categoryTreeId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }
}
