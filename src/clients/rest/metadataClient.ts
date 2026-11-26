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
} from "../../generated/metadata/client/index.js";
import {
  getAutomotivePartsCompatibilityPolicies,
  getCategoryPolicies,
  getClassifiedAdPolicies,
  getCurrencies,
  getExtendedProducerResponsibilityPolicies,
  getHazardousMaterialsLabels,
  getItemConditionPolicies,
  getListingStructurePolicies,
  getListingTypePolicies,
  getMinimumListingPricePolicies,
  getMotorsListingPolicies,
  getNegotiatedPricePolicies,
  getProductSafetyLabels,
  getRegulatoryPolicies,
  getReturnPolicies,
  getShippingPolicies,
  getSiteVisibilityPolicies,
  getCompatibilitiesBySpecification,
  getCompatibilityPropertyNames,
  getCompatibilityPropertyValues,
  getMultiCompatibilityPropertyValues,
  getProductCompatibilities,
  getExcludeShippingLocations,
  getHandlingTimes,
  getShippingCarriers,
  getShippingLocations,
  getShippingServices,
  getSalesTaxJurisdictions,
  type GetAutomotivePartsCompatibilityPoliciesData,
  type GetCategoryPoliciesData,
  type GetClassifiedAdPoliciesData,
  type GetCurrenciesData,
  type GetExtendedProducerResponsibilityPoliciesData,
  type GetHazardousMaterialsLabelsData,
  type GetItemConditionPoliciesData,
  type GetListingStructurePoliciesData,
  type GetListingTypePoliciesData,
  type GetMinimumListingPricePoliciesData,
  type GetMotorsListingPoliciesData,
  type GetNegotiatedPricePoliciesData,
  type GetProductSafetyLabelsData,
  type GetRegulatoryPoliciesData,
  type GetReturnPoliciesData,
  type GetShippingPoliciesData,
  type GetSiteVisibilityPoliciesData,
  type GetCompatibilitiesBySpecificationData,
  type GetCompatibilityPropertyNamesData,
  type GetCompatibilityPropertyValuesData,
  type GetMultiCompatibilityPropertyValuesData,
  type GetProductCompatibilitiesData,
  type GetExcludeShippingLocationsData,
  type GetHandlingTimesData,
  type GetShippingCarriersData,
  type GetShippingLocationsData,
  type GetShippingServicesData,
  type GetSalesTaxJurisdictionsData,
} from "../../generated/metadata/index.js";

/** Typed metadata REST wrapper. One method per operationId over the generated hey-api client. */
export class MetadataClient extends GeneratedRestClient<HeyApiClient> {
  constructor(config: ListingMetadataConfiguration, auth: KiotaAuthProvider) {
    const baseUrl = config.metadataBaseUrl ?? "https://api.ebay.com/sell/metadata/v1";
    assertTrustedUrl(baseUrl, config.allowedHosts);
    super(createHeyApiClient(createHeyApiConfig({ baseUrl })), auth, config, baseUrl);
  }

  async getAutomotivePartsCompatibilityPolicies(
    marketplaceId: NonNullable<GetAutomotivePartsCompatibilityPoliciesData["path"]>["marketplace_id"],
    acceptEncoding?: NonNullable<GetAutomotivePartsCompatibilityPoliciesData["headers"]>["Accept-Encoding"],
    query?: GetAutomotivePartsCompatibilityPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getAutomotivePartsCompatibilityPolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptEncoding === undefined ? {} : { "Accept-Encoding": acceptEncoding }) },
      })
    );
  }

  async getCategoryPolicies(
    marketplaceId: NonNullable<GetCategoryPoliciesData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetCategoryPoliciesData["headers"]>["Accept-Language"],
    query?: GetCategoryPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCategoryPolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getClassifiedAdPolicies(
    marketplaceId: NonNullable<GetClassifiedAdPoliciesData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetClassifiedAdPoliciesData["headers"]>["Accept-Language"],
    query?: GetClassifiedAdPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getClassifiedAdPolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getCurrencies(
    marketplaceId: NonNullable<GetCurrenciesData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetCurrenciesData["headers"]>["Accept-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCurrencies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getExtendedProducerResponsibilityPolicies(
    marketplaceId: NonNullable<GetExtendedProducerResponsibilityPoliciesData["path"]>["marketplace_id"],
    acceptEncoding?: NonNullable<GetExtendedProducerResponsibilityPoliciesData["headers"]>["Accept-Encoding"],
    acceptLanguage?: NonNullable<GetExtendedProducerResponsibilityPoliciesData["headers"]>["Accept-Language"],
    query?: GetExtendedProducerResponsibilityPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getExtendedProducerResponsibilityPolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptEncoding === undefined ? {} : { "Accept-Encoding": acceptEncoding }), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getHazardousMaterialsLabels(
    marketplaceId: NonNullable<GetHazardousMaterialsLabelsData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetHazardousMaterialsLabelsData["headers"]>["Accept-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getHazardousMaterialsLabels({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getItemConditionPolicies(
    marketplaceId: NonNullable<GetItemConditionPoliciesData["path"]>["marketplace_id"],
    acceptEncoding?: NonNullable<GetItemConditionPoliciesData["headers"]>["Accept-Encoding"],
    acceptLanguage?: NonNullable<GetItemConditionPoliciesData["headers"]>["Accept-Language"],
    query?: GetItemConditionPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getItemConditionPolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptEncoding === undefined ? {} : { "Accept-Encoding": acceptEncoding }), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getListingStructurePolicies(
    marketplaceId: NonNullable<GetListingStructurePoliciesData["path"]>["marketplace_id"],
    acceptEncoding?: NonNullable<GetListingStructurePoliciesData["headers"]>["Accept-Encoding"],
    acceptLanguage?: NonNullable<GetListingStructurePoliciesData["headers"]>["Accept-Language"],
    query?: GetListingStructurePoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getListingStructurePolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptEncoding === undefined ? {} : { "Accept-Encoding": acceptEncoding }), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getListingTypePolicies(
    marketplaceId: NonNullable<GetListingTypePoliciesData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetListingTypePoliciesData["headers"]>["Accept-Language"],
    query?: GetListingTypePoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getListingTypePolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getMinimumListingPricePolicies(
    marketplaceId: NonNullable<GetMinimumListingPricePoliciesData["path"]>["marketplace_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getMinimumListingPricePolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getMotorsListingPolicies(
    marketplaceId: NonNullable<GetMotorsListingPoliciesData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetMotorsListingPoliciesData["headers"]>["Accept-Language"],
    query?: GetMotorsListingPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getMotorsListingPolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getNegotiatedPricePolicies(
    marketplaceId: NonNullable<GetNegotiatedPricePoliciesData["path"]>["marketplace_id"],
    acceptEncoding?: NonNullable<GetNegotiatedPricePoliciesData["headers"]>["Accept-Encoding"],
    acceptLanguage?: NonNullable<GetNegotiatedPricePoliciesData["headers"]>["Accept-Language"],
    query?: GetNegotiatedPricePoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getNegotiatedPricePolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptEncoding === undefined ? {} : { "Accept-Encoding": acceptEncoding }), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getProductSafetyLabels(
    marketplaceId: NonNullable<GetProductSafetyLabelsData["path"]>["marketplace_id"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getProductSafetyLabels({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }

  async getRegulatoryPolicies(
    marketplaceId: NonNullable<GetRegulatoryPoliciesData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetRegulatoryPoliciesData["headers"]>["Accept-Language"],
    query?: GetRegulatoryPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getRegulatoryPolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getReturnPolicies(
    marketplaceId: NonNullable<GetReturnPoliciesData["path"]>["marketplace_id"],
    acceptEncoding?: NonNullable<GetReturnPoliciesData["headers"]>["Accept-Encoding"],
    acceptLanguage?: NonNullable<GetReturnPoliciesData["headers"]>["Accept-Language"],
    query?: GetReturnPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getReturnPolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptEncoding === undefined ? {} : { "Accept-Encoding": acceptEncoding }), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getShippingPolicies(
    marketplaceId: NonNullable<GetShippingPoliciesData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetShippingPoliciesData["headers"]>["Accept-Language"],
    query?: GetShippingPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getShippingPolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getSiteVisibilityPolicies(
    marketplaceId: NonNullable<GetSiteVisibilityPoliciesData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetSiteVisibilityPoliciesData["headers"]>["Accept-Language"],
    query?: GetSiteVisibilityPoliciesData["query"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSiteVisibilityPolicies({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        query,
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getCompatibilitiesBySpecification(
    body: GetCompatibilitiesBySpecificationData["body"],
    xEbayCMarketplaceId: NonNullable<GetCompatibilitiesBySpecificationData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCompatibilitiesBySpecification({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getCompatibilityPropertyNames(
    body: GetCompatibilityPropertyNamesData["body"],
    xEbayCMarketplaceId: NonNullable<GetCompatibilityPropertyNamesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCompatibilityPropertyNames({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getCompatibilityPropertyValues(
    body: GetCompatibilityPropertyValuesData["body"],
    xEbayCMarketplaceId: NonNullable<GetCompatibilityPropertyValuesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getCompatibilityPropertyValues({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getMultiCompatibilityPropertyValues(
    body: GetMultiCompatibilityPropertyValuesData["body"],
    xEbayCMarketplaceId: NonNullable<GetMultiCompatibilityPropertyValuesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getMultiCompatibilityPropertyValues({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getProductCompatibilities(
    body: GetProductCompatibilitiesData["body"],
    xEbayCMarketplaceId: NonNullable<GetProductCompatibilitiesData["headers"]>["X-EBAY-C-MARKETPLACE-ID"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getProductCompatibilities({
        client: this.client,
        throwOnError: true,
        body,
        headers: { ...this.headers(accessToken, requestOptions), "Content-Type": "application/json", "X-EBAY-C-MARKETPLACE-ID": xEbayCMarketplaceId },
      })
    );
  }

  async getExcludeShippingLocations(
    marketplaceId: NonNullable<GetExcludeShippingLocationsData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetExcludeShippingLocationsData["headers"]>["Accept-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getExcludeShippingLocations({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getHandlingTimes(
    marketplaceId: NonNullable<GetHandlingTimesData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetHandlingTimesData["headers"]>["Accept-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getHandlingTimes({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getShippingCarriers(
    marketplaceId: NonNullable<GetShippingCarriersData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetShippingCarriersData["headers"]>["Accept-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getShippingCarriers({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getShippingLocations(
    marketplaceId: NonNullable<GetShippingLocationsData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetShippingLocationsData["headers"]>["Accept-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getShippingLocations({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getShippingServices(
    marketplaceId: NonNullable<GetShippingServicesData["path"]>["marketplace_id"],
    acceptLanguage?: NonNullable<GetShippingServicesData["headers"]>["Accept-Language"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getShippingServices({
        client: this.client,
        throwOnError: true,
        path: { marketplace_id: marketplaceId },
        headers: { ...this.headers(accessToken, requestOptions), ...(acceptLanguage === undefined ? {} : { "Accept-Language": acceptLanguage }) },
      })
    );
  }

  async getSalesTaxJurisdictions(
    countryCode: NonNullable<GetSalesTaxJurisdictionsData["path"]>["countryCode"],
    accessToken?: string,
    requestOptions?: RequestOptions
  ) {
    return this.run(() =>
      getSalesTaxJurisdictions({
        client: this.client,
        throwOnError: true,
        path: { countryCode },
        headers: this.headers(accessToken, requestOptions),
      })
    );
  }
}
