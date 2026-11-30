import {
  GET_ASSIGNED_STAGES,
  GET_VEHICLE_TRACKING_LIST,
  GET_PLANTS,
  GET_BILL_TO_PARTY_DROPDOWN_OPTIONS,
  GET_ASSIGNED_STAGES_FOR_WORKFLOW_ASSIGNED_TO_USER,
} from 'src/redux/Actions/Type';

const initialState = {
  assignedStages: [],
  vehicleTrackingList: [],
  plantsData: [],
  billToPartyDropdownOptions: [],
  assignedStagesForWorkflowAssignedToUser: null,
};

const vehicleTrackingReducer = (state = initialState, action = {}) => {
  const { type, payload } = action;
  switch (type) {
    case GET_ASSIGNED_STAGES:
      return {
        ...state,
        assignedStages: payload,
      };
    case GET_VEHICLE_TRACKING_LIST:
      return {
        ...state,
        vehicleTrackingList: payload,
      };
    case GET_PLANTS:
      return {
        ...state,
        plantsData: payload,
      };
    case GET_BILL_TO_PARTY_DROPDOWN_OPTIONS:
      return {
        ...state,
        billToPartyDropdownOptions: payload,
      };
    case GET_ASSIGNED_STAGES_FOR_WORKFLOW_ASSIGNED_TO_USER:
      return {
        ...state,
        assignedStagesForWorkflowAssignedToUser: payload,
      };
    default:
      return state;
  }
};

export default vehicleTrackingReducer;
