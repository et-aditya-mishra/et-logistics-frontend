import {
  updateVehicleTrackingDetailsApi,
  getVehicleDropdownOptionsApi,
  getTransporterDropdownOptionsApi,
  updateVehicleTrackingLoadLineItemApi,
  getVehicleTrackingAttachedLoadsApi,
  getLoadLineItemsForVehicleTrackingApi,
  getReasonsDropdownOptionsForVehicleTrackingApi,
  updateVehicleTrackingStatusApi,
  updateVehicleTrackingOnHoldApi,
} from 'src/api/vehicleTrackingOutwardApi';
import {
  UPDATE_VEHICLE_TRACKING_DETAILS,
  GET_VEHICLE_DROPDOWN_OPTIONS,
  GET_TRANSPORTER_DROPDOWN_OPTIONS,
  UPDATE_VEHICLE_TRACKING_LOAD_LINE_ITEM,
  GET_VEHICLE_TRACKING_ATTACHED_LOADS,
  GET_LOAD_LINE_ITEMS_FOR_VEHICLE_TRACKING,
  GET_REASONS_DROPDOWN_OPTIONS_FOR_VEHICLE_TRACKING,
  UPDATE_VEHICLE_TRACKING_STATUS,
  UPDATE_VEHICLE_TRACKING_ON_HOLD,
} from 'src/redux/Actions/Type';

export const getVehicleDropdownOptions =
  (tenantOrganisationId, vehicleSearchTerm, transporterId) => (dispatch) =>
    getVehicleDropdownOptionsApi(
      tenantOrganisationId,
      vehicleSearchTerm,
      transporterId,
    ).then((data) => {
      dispatch({
        type: GET_VEHICLE_DROPDOWN_OPTIONS,
        payload: data,
      });
    });

export const getTransporterDropdownOptions =
  (tenantOrganisationId, searchTerm, vehicleId) => (dispatch) =>
    getTransporterDropdownOptionsApi(
      tenantOrganisationId,
      searchTerm,
      vehicleId,
    ).then((data) => {
      dispatch({
        type: GET_TRANSPORTER_DROPDOWN_OPTIONS,
        payload: data,
      });
    });

export const getVehicleTrackingAttachedLoads =
  (tenantOrganisationId, vehicleTrackingNumber) => (dispatch) =>
    getVehicleTrackingAttachedLoadsApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_VEHICLE_TRACKING_ATTACHED_LOADS,
        payload: data,
      });
    });

export const updateVehicleTrackingLoadLineItem = (payload) => (dispatch) =>
  updateVehicleTrackingLoadLineItemApi(payload).then((data) => {
    dispatch({
      type: UPDATE_VEHICLE_TRACKING_LOAD_LINE_ITEM,
      payload: data,
    });
  });

export const getLoadLineItemsForVehicleTracking =
  (tenantOrganisationId, vehicleTrackingNumber) => (dispatch) =>
    getLoadLineItemsForVehicleTrackingApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_LOAD_LINE_ITEMS_FOR_VEHICLE_TRACKING,
        payload: data,
      });
    });

export const updateVehicleTrackingOnHold = (payload) => (dispatch) =>
  updateVehicleTrackingOnHoldApi(payload).then((data) => {
    dispatch({
      type: UPDATE_VEHICLE_TRACKING_ON_HOLD,
      payload: data,
    });
    return Promise.resolve(data);
  });

export const updateVehicleTrackingDetails = (payload) => (dispatch) =>
  updateVehicleTrackingDetailsApi(payload).then((data) => {
    dispatch({
      type: UPDATE_VEHICLE_TRACKING_DETAILS,
      payload: data,
    });
    return Promise.resolve(data);
  });

export const updateVehicleTrackingStatus = (payload) => (dispatch) =>
  updateVehicleTrackingStatusApi(payload).then((data) => {
    dispatch({
      type: UPDATE_VEHICLE_TRACKING_STATUS,
      payload: data,
    });
    return Promise.resolve(data);
  });

export function getReasonsDropdownOptionsForVehicleTracking(
  tenantOrganisationId,
  documentType,
) {
  return (dispatch) =>
    getReasonsDropdownOptionsForVehicleTrackingApi(
      tenantOrganisationId,
      documentType,
    ).then((data) => {
      dispatch({
        type: GET_REASONS_DROPDOWN_OPTIONS_FOR_VEHICLE_TRACKING,
        payload: data,
      });
      return Promise.resolve(data);
    });
}
