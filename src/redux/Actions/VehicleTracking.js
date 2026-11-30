import {
  getAssignedStagesApi,
  getVehicleTrackingListApi,
  getPlantsApi,
  getBillToPartyDropdownOptionsApi,
  getAvailableStagesForWorkflowAssignedToUserApi,
} from 'src/api/vehicleTracking';
import {
  GET_ASSIGNED_STAGES,
  GET_VEHICLE_TRACKING_LIST,
  GET_PLANTS,
  GET_BILL_TO_PARTY_DROPDOWN_OPTIONS,
  GET_ASSIGNED_STAGES_FOR_WORKFLOW_ASSIGNED_TO_USER,
} from 'src/redux/Actions/Type';

export const getAssignedStages = (profileId, directions) => (dispatch) =>
  getAssignedStagesApi(profileId, directions).then((data) => {
    dispatch({
      type: GET_ASSIGNED_STAGES,
      payload: data,
    });
  });

export function getVehicleTrackingList(
  tenantOrganisationId,
  pageNumber,
  searchInput,
  tableSortOrder,
  tableSortField,
  tableFieldFilter,
  paginationBatchSize,
  queryString,
) {
  return (dispatch) =>
    getVehicleTrackingListApi(
      tenantOrganisationId,
      pageNumber,
      searchInput,
      tableSortOrder,
      tableSortField,
      tableFieldFilter,
      paginationBatchSize,
      queryString,
    ).then((data) => {
      dispatch({
        type: GET_VEHICLE_TRACKING_LIST,
        payload: data,
      });
      return data;
    });
}

export const getPlants = (tenantOrganisationId) => (dispatch) =>
  getPlantsApi(tenantOrganisationId).then((data) => {
    dispatch({
      type: GET_PLANTS,
      payload: data,
    });
  });

export const getBillToPartyDropdownOptions =
  (tenantOrganisationId, searchTerm) => (dispatch) =>
    getBillToPartyDropdownOptionsApi(tenantOrganisationId, searchTerm).then(
      (data) => {
        dispatch({
          type: GET_BILL_TO_PARTY_DROPDOWN_OPTIONS,
          payload: data,
        });
      },
    );

export function getAvailableStagesForWorkflowAssignedToUser(
  tenantOrganisationId,
  workflowId,
  direction,
) {
  return (dispatch) =>
    getAvailableStagesForWorkflowAssignedToUserApi(
      tenantOrganisationId,
      workflowId,
      direction,
    )
      .then((data) => {
        dispatch({
          type: GET_ASSIGNED_STAGES_FOR_WORKFLOW_ASSIGNED_TO_USER,
          payload: data,
        });
        return data;
      })
      .catch((error) => {
        throw error;
      });
}
