import { getTenantConfigurationsApi } from 'src/api/tenant';
import { GET_TENANT_CONFIGURATIONS } from 'src/redux/Actions/Type';

export const getTenantConfigurations =
  (tenantId, tenantOrganisationId, appLabelId) => (dispatch) =>
    getTenantConfigurationsApi(tenantId, tenantOrganisationId, appLabelId).then(
      (data) => {
        dispatch({
          type: GET_TENANT_CONFIGURATIONS,
          payload: data,
        });
      },
    );
