import config from 'src/config/config';
import api from 'src/api/interceptor';

export function getVehicleDropdownOptionsApi(
  tenantOrganisationId,
  vehicleSearchTerm,
  transporterId,
) {
  return api
    .get(
      `${config.test_url}api/vehicle-tracking/get-vehicle-dropdown-options/`,
      {
        params: {
          tenant_organisation_id: tenantOrganisationId,
          search_term: vehicleSearchTerm,
          transporter_id: transporterId,
        },
      },
    )
    .then((res) => Promise.resolve(res));
}

export function getTransporterDropdownOptionsApi(
  tenantOrganisationId,
  searchTerm,
  vehicleId,
) {
  return api
    .get(
      `${config.test_url}api/vehicle-tracking/get-transporter-dropdown-options/`,
      {
        params: {
          tenant_organisation_id: tenantOrganisationId,
          search_term: searchTerm,
          vehicle_id: vehicleId,
        },
      },
    )
    .then((res) => Promise.resolve(res));
}

export function getVehicleTrackingAttachedLoadsApi(
  tenantOrganisationId,
  vehicleTrackingNumber,
) {
  return api
    .get(
      `${config.test_url}api/vehicle-tracking/get-vehicle-tracking-attached-loads/?vehicle_tracking_number=${vehicleTrackingNumber}&tenant_organisation_id=${tenantOrganisationId}`,
    )
    .then((res) => Promise.resolve(res));
}

export function updateVehicleTrackingLoadLineItemApi(data) {
  return api
    .post(
      `${config.test_url}api/vehicle-tracking/update-vehicle-tracking-load-line-item/`,
      data,
    )
    .then((res) => Promise.resolve(res));
}

export function getLoadLineItemsForVehicleTrackingApi(
  tenantOrganisationId,
  vehicleTrackingNumber,
) {
  return api
    .get(
      `${config.test_url}api/vehicle-tracking/get-load-line-items-for-vehicle-tracking/?tenant_organisation_id=${tenantOrganisationId}&vehicle_tracking_number=${vehicleTrackingNumber}`,
    )
    .then((res) => Promise.resolve(res));
}

export function updateVehicleTrackingOnHoldApi(data) {
  return api
    .post(
      `${config.test_url}api/vehicle-tracking/update-vehicle-tracking-on-hold/`,
      data,
    )
    .then((res) => Promise.resolve(res));
}

export function updateVehicleTrackingDetailsApi(data) {
  return api
    .post(
      `${config.test_url}api/vehicle-tracking/update-vehicle-tracking-details/`,
      data,
    )
    .then((res) => Promise.resolve(res));
}

export function updateVehicleTrackingStatusApi(data) {
  return api
    .post(
      `${config.test_url}api/vehicle-tracking/update-vehicle-tracking-status/`,
      data,
    )
    .then((res) => Promise.resolve(res));
}

export function getReasonsDropdownOptionsForVehicleTrackingApi(
  tenantOrganisationId,
  documentType,
) {
  const params = {
    tenant_organisation_id: tenantOrganisationId,
    document_type: documentType,
  };
  return api
    .get(
      `${config.test_url}api/vehicle-tracking/get-reasons-dropdown-options-for-vehicle-tracking/?`,
      { params },
    )
    .then((res) => Promise.resolve(res));
}
