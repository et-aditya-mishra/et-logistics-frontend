import config from 'src/config/config';
import api from 'src/api/interceptor';

export function getAssignedStagesApi(profileId, directions) {
  const params = new URLSearchParams({
    profile_id: profileId,
  });
  directions.forEach((directionValue) => {
    if (directionValue) {
      params.append('direction', directionValue);
    }
  });

  return api
    .get(
      `${config.test_url}api/vehicle-tracking/get-stages-assigned-for-profile/?${params.toString()}`,
    )
    .then((res) => Promise.resolve(res));
}

export function getVehicleTrackingListApi(
  tenantOrganisationId,
  pageNumber,
  searchInput,
  tableSortOrder,
  tableSortField,
  tableFieldFilter,
  paginationBatchSize,
  queryString,
) {
  const params = new URLSearchParams(queryString);

  tableFieldFilter?.forEach((fieldId) => params.append('field_id', fieldId));

  return api
    .get(
      `${config.test_url}api/vehicle-tracking/get-vehicle-trackings/?${params.toString()}`,
      {
        params: {
          tenant_organisation_id: tenantOrganisationId,
          page_number: pageNumber,
          search_term: searchInput || null,
          sort_order: tableSortOrder,
          sort_field: tableSortField,
          pagination_batch_size: paginationBatchSize,
        },
      },
    )
    .then((res) => Promise.resolve(res));
}

export function getPlantsApi(tenantOrganisationId) {
  return api
    .get(
      `${config.test_url}api/oms/get-plants/?tenant_organisation_id=${tenantOrganisationId}`,
    )
    .then((res) => Promise.resolve(res));
}

export function getBillToPartyDropdownOptionsApi(
  tenantOrganisationId,
  searchTerm,
) {
  return api
    .get(`${config.test_url}api/oms/get-business-partner-function/`, {
      params: {
        tenant_organisation_id: tenantOrganisationId,
        search_term: searchTerm,
        business_partner_function_type: '3', // Bill-To-Party
      },
    })
    .then((res) => Promise.resolve(res));
}

export function getAvailableStagesForWorkflowAssignedToUserApi(
  tenantOrganisationId,
  workflowId,
  direction,
) {
  const params = new URLSearchParams();
  params.append('tenant_organisation_id', tenantOrganisationId);

  if (workflowId) {
    const workflowIds = Array.isArray(workflowId) ? workflowId : [workflowId];

    workflowIds.forEach((item) => {
      params.append('workflow_id', item);
    });
  }

  if (direction) {
    const directions = Array.isArray(direction) ? direction : [direction];

    directions.forEach((item) => {
      params.append('directions', item);
    });
  }

  return api.get(
    `${config.test_url}api/vehicle-tracking/get-available-stages-for-workflow-assigned-to-user/?${params.toString()}`,
  );
}
