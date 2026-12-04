import { useSelector } from 'react-redux';

export const usePermissions = () => {
  const tenantConfigurationData = useSelector(
    (state) => state.tenantReducer.tenantConfigurations,
  );

  const {
    position_permissions: positionPermissions,
    team_permissions: teamPermissions,
  } = tenantConfigurationData?.tenantPermissions || {};

  const isPermissionsLoaded = tenantConfigurationData !== null;

  const hasPermission = (permissionCodename) => {
    const noPermissionsAssigned =
      isPermissionsLoaded &&
      (positionPermissions?.length === 0 || !positionPermissions) &&
      (teamPermissions?.length === 0 || !teamPermissions);

    if (noPermissionsAssigned) return true;

    const permissions = [
      ...(positionPermissions || []),
      ...(teamPermissions || []),
    ];

    return permissions.some(
      (permission) => permission.codename === permissionCodename,
    );
  };

  return {
    isPermissionsLoaded,
    positionPermissions,
    teamPermissions,
    hasPermission,
  };
};
