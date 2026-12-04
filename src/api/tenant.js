import config from 'src/config/config';
import api from 'src/api/interceptor';

export function getTenantFeatureFlagsApi(tenantId) {
  return api
    .get(
      `${config.test_url}api/tenant/get-tenant-feature-flags/?tenant_id=${tenantId}`,
    )
    .then((res) => Promise.resolve(res));
}

export function getTenantConfigurationsApi(
  tenantId,
  tenantOrganisationId,
  appLabelId,
) {
  return api
    .get(`${config.test_url}api/tenant/get-tenant-configurations/`, {
      params: {
        tenant_id: tenantId,
        tenant_organisation_id: tenantOrganisationId,
        app_label_id: appLabelId,
      },
    })
    .then((res) => Promise.resolve(res));
}

export function getProfilesApi(tenantId, searchTerm) {
  return api
    .get(`${config.test_url}api/core/get-profiles/`, {
      params: {
        tenant_id: tenantId,
        search_term: searchTerm,
      },
    })
    .then((res) => Promise.resolve(res));
}
