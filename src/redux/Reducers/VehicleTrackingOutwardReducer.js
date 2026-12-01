import {
  GET_VEHICLE_DROPDOWN_OPTIONS,
  GET_TRANSPORTER_DROPDOWN_OPTIONS,
  GET_VEHICLE_TRACKING_ATTACHED_LOADS,
  UPDATE_VEHICLE_TRACKING_LOAD_LINE_ITEM,
  GET_LOAD_LINE_ITEMS_FOR_VEHICLE_TRACKING,
  UPDATE_VEHICLE_TRACKING_ON_HOLD,
  UPDATE_VEHICLE_TRACKING_DETAILS,
  UPDATE_VEHICLE_TRACKING_STATUS,
  GET_REASONS_DROPDOWN_OPTIONS_FOR_VEHICLE_TRACKING,
} from 'src/redux/Actions/Type';

const initialState = {
  vehicleDropdownOptions: [],
  transporterDropdownOptions: [],
  vehicleTrackingAttachedLoads: [],
  updateVehicleTrackingLoadLineItem: {},
  loadLineItemsForVehicleTracking: null,
  updateVehicleTrackingDetails: {},
  products: null,
  updateVehicleTrackingStatus: {},
  reasonsDropdownOptionsForVehicleTracking: null,
};

const vehicleTrackingOutwardReducer = (state = initialState, action = {}) => {
  const { type, payload } = action;
  switch (type) {
    case GET_VEHICLE_DROPDOWN_OPTIONS:
      return {
        ...state,
        vehicleDropdownOptions: payload,
      };
    case GET_TRANSPORTER_DROPDOWN_OPTIONS:
      return {
        ...state,
        transporterDropdownOptions: payload,
      };
    case GET_VEHICLE_TRACKING_ATTACHED_LOADS:
      return {
        ...state,
        vehicleTrackingAttachedLoads: payload,
      };
    case UPDATE_VEHICLE_TRACKING_LOAD_LINE_ITEM:
      return {
        ...state,
        updateVehicleTrackingLoadLineItem: payload,
      };
    case GET_LOAD_LINE_ITEMS_FOR_VEHICLE_TRACKING:
      return {
        ...state,
        loadLineItemsForVehicleTracking: payload,
      };
    case UPDATE_VEHICLE_TRACKING_ON_HOLD:
      return {
        ...state,
        updateVehicleTrackingOnHold: payload,
      };
    case UPDATE_VEHICLE_TRACKING_DETAILS:
      return {
        ...state,
        updateVehicleTrackingDetails: payload,
      };
    case UPDATE_VEHICLE_TRACKING_STATUS:
      return {
        ...state,
        updateVehicleTrackingStatus: payload,
      };
    case GET_REASONS_DROPDOWN_OPTIONS_FOR_VEHICLE_TRACKING:
      return {
        ...state,
        reasonsDropdownOptionsForVehicleTracking: payload,
      };
    default:
      return state;
  }
};

export default vehicleTrackingOutwardReducer;
