import config from 'src/config/config';
import api from 'src/api/interceptor';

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
