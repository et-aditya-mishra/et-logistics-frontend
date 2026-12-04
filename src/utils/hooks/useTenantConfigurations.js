import { useSelector } from 'react-redux';
import config from 'src/config/config';

export const useTenantConfigurations = () => {
  const tenantConfigurationData = useSelector(
    (state) => state.tenantReducer.tenantConfigurations,
  );

  const {
    tenantModulePermissions = {},
    tenantFeatures = [],
    tenantConfigurations = [],
    // The map provider of the tenant organisation and its key
    routeProviderConfig = {},
  } = tenantConfigurationData || {};

  const tenantProductConfiguration = tenantConfigurations.find(
    (productConfiguration) =>
      String(productConfiguration.product) === String(config.app_label_id),
  );

  return {
    tenantConfigurationData,
    tenantModulePermissions,
    tenantFeatures,
    tenantProductConfiguration,
    routeProviderConfig,
  };
};
