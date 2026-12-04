import {
  GET_TARGET_VS_ACTUAL_FOR_CONFIG,
  GET_TIMELINE,
  GET_PO_LIST,
  GET_PO_ITEMS,
  MOVE_TO_NEXT_STAGE,
  CREATE_UPCOMING_WORKFLOW_STAGE_REQUEST,
  GET_VEHICLE_TRACKING_DETAILS,
  GET_BARCODE,
  GET_ASSIGNED_STAGES,
  GET_TARGET_VS_ACTUAL_CONFIG_FOR_WORKFLOW_STAGE,
  CREATE_TARGET_VS_ACTUAL_LOGS,
  GET_VEHICLE_TRACKING_LIST,
  GET_NEXT_AVAILABLE_WORKFLOW_STAGES,
  SKIP_AND_MOVE_VT_TO_ANOTHER_WS,
  CAPTURE_VEHICLE_WEIGHT,
  GET_CAMERA_WEIGHT_REPORT_DATA,
  GET_WEIGH_BRIDGE_WORK_CENTERS,
  GET_PACK_TYPE_FOR_PURCHASE_ORDER_LINE_ITEM,
  CREATE_VEHICLE_TRACKING_LINE_ITEM,
  UPDATE_VEHICLE_TRACKING_LINE_ITEM,
  GET_VEHICLE_TRACKING_LINE_ITEM,
  GET_STORAGE_LOCATIONS_GROUPED_BY_PLANT,
  CREATE_GRN_FOR_VEHICLE_TRACKING,
  GET_PLANTS,
  GET_BILL_TO_PARTY_DROPDOWN_OPTIONS,
  GET_TARE_WEIGHT_HISTORY_FOR_VEHICLE_NUMBER,
  GET_UNIT_OF_MEASUREMENTS,
  GET_UNIT_OF_MEASUREMENT_CONVERSIONS,
  GET_VEHICLE_TRACKING_LINE_ITEM_QUALITY_CHECK_LOG,
  GET_DIMENSION_FOR_QUALITY_CHECK_CREATE_LOG,
  CREATE_VEHICLE_TRACKING_LINE_ITEM_QUALITY_CHECK_LOG,
  GET_AVAILABLE_QUALITY_CHECKS_FOR_VEHICLE_TRACKING,
  GET_LOG_FOR_QUALITY_CHECKS,
  GET_VEHICLE_TRACKING_LINE_ITEM_REJECTION_LOGS,
  GET_WORKFLOW_STAGES_DATA_FOR_UPCOMING_STAGE_REQUEST,
  GET_UPCOMING_WORKFLOW_STAGE_REQUEST,
  GET_VEHICLE_TRACKING_CHANGE_LOGS,
  CREATE_VEHICLE_TRACKING_ATTACHMENT,
  GET_PREFILL_SUGGESTIONS_FOR_VEHICLE_TRACKING_LINE_ITEMS,
  GET_VEHICLE_TRACKING_ATTACHMENTS,
  DELETE_VEHICLE_TRACKING_ATTACHMENT,
  GET_TENANT_FEATURE_FLAGS,
  GET_ASSIGNED_STAGES_FOR_WORKFLOW_ASSIGNED_TO_USER,
  RESET_VEHICLE_TRACKING_DETAILS,
  RESET_TIMELINE,
  GET_VEHICLE_TRACKING_COMMENTS,
  CREATE_COMMENT_FOR_VEHICLE_TRACKING,
  UPLOAD_VEHICLE_TRACKING_ATTACHMENTS,
  GET_DOCUMENT_LIST_FOR_VEHICLE_TRACKING,
} from 'src/redux/Actions/Type';

const initialState = {
  targetVsActualItems: [],
  timeline: {},
  workflowStagesDataForUpcomingStageRequest: [],
  upcomingWorkflowStageRequest: {},
  poDetailData: {},
  barcode: [],
  poItems: [],
  moveToNextStage: {},
  createUpcomingWorkflowStageRequest: {},
  vehicleTrackingDetails: [],
  assignedStages: [],
  targetVsActualConfig: [],
  targetVsActualLogs: {},
  vehicleTrackingList: [],
  vehicleTrackingWorkflowStagesData: {},
  skipAndMoveVtToAnotherWs: {},
  captureVehicleWeightResponse: {},
  cameraWeightReportData: {},
  weighBridgeWorkCenters: [],
  packTypeForPurchaseOrderLineItem: {},
  createVehicleTrackingLineItem: {},
  updateVehicleTrackingLineItem: {},
  vehicleTrackingLineItemList: [],
  storageLocationsGroupedByPlant: [],
  createGrnForVehicleTrackingResponse: {},
  plantsData: [],
  billToPartyDropdownOptions: [],
  tareWeightHistoryForVehicleNumber: null,
  unitOfMeasurements: [],
  preferredUom: null,
  preferredUomConversions: null,
  vehicleTrackingLineItemQualityCheckList: {},
  getDimensionForQualityChecklog: {},
  createVehicleTrackingLineItemQualityCheckLog: {},
  availableQualityChecksForVehicleTracking: [],
  getLogDataForQualityCheck: [],
  vehicleTrackingLineItemRejectionLogs: [],
  tenantFeatureFlags: {},
  createAttachment: {},
  allInvoiceSuggestionsForVehicleTracking: {},
  vehicleTrackingAttachments: null,
  deleteAttachment: {},
  assignedStagesForWorkflowAssignedToUser: null,
  vehicleTrackingComments: [],
  createCommentForVehicleTracking: {},
  uploadVehicleTrackingAttachments: [],
  documentListForVehicleTracking: [],
};

const vehicleTrackingReducer = (state = initialState, action = {}) => {
  const { type, payload } = action;
  switch (type) {
    case GET_TIMELINE:
      return {
        ...state,
        timeline: payload,
      };
    case RESET_TIMELINE:
      return {
        ...state,
        timeline: {},
      };
    case GET_WORKFLOW_STAGES_DATA_FOR_UPCOMING_STAGE_REQUEST:
      return {
        ...state,
        workflowStagesDataForUpcomingStageRequest: payload,
      };
    case GET_UPCOMING_WORKFLOW_STAGE_REQUEST:
      return {
        ...state,
        upcomingWorkflowStageRequest: payload,
      };
    case GET_VEHICLE_TRACKING_DETAILS:
      return {
        ...state,
        vehicleTrackingDetails: payload,
      };
    case RESET_VEHICLE_TRACKING_DETAILS:
      return {
        ...state,
        vehicleTrackingDetails: [],
      };
    case GET_PO_ITEMS:
      return {
        ...state,
        poItems: payload,
      };
    case GET_TARGET_VS_ACTUAL_FOR_CONFIG:
      return {
        ...state,
        targetVsActualItems: payload,
      };
    case GET_PO_LIST:
      return {
        ...state,
        poDetailData: payload,
      };
    case MOVE_TO_NEXT_STAGE:
      return {
        ...state,
        moveToNextStage: payload,
      };
    case CREATE_UPCOMING_WORKFLOW_STAGE_REQUEST:
      return {
        ...state,
        createUpcomingWorkflowStageRequest: payload,
      };
    case GET_BARCODE:
      return {
        ...state,
        barcode: payload,
      };
    case GET_ASSIGNED_STAGES:
      return {
        ...state,
        assignedStages: payload,
      };
    case GET_TARGET_VS_ACTUAL_CONFIG_FOR_WORKFLOW_STAGE:
      return {
        ...state,
        targetVsActualConfig: payload,
      };
    case CREATE_TARGET_VS_ACTUAL_LOGS:
      return {
        ...state,
        targetVsActualLogs: payload,
      };
    case GET_VEHICLE_TRACKING_LIST:
      return {
        ...state,
        vehicleTrackingList: payload,
      };
    case GET_NEXT_AVAILABLE_WORKFLOW_STAGES:
      return {
        ...state,
        vehicleTrackingWorkflowStagesData: payload,
      };
    case SKIP_AND_MOVE_VT_TO_ANOTHER_WS:
      return {
        ...state,
        skipAndMoveVtToAnotherWs: payload,
      };
    case CAPTURE_VEHICLE_WEIGHT:
      return {
        ...state,
        captureVehicleWeightResponse: payload,
      };
    case GET_CAMERA_WEIGHT_REPORT_DATA:
      return {
        ...state,
        cameraWeightReportData: payload,
      };
    case GET_WEIGH_BRIDGE_WORK_CENTERS:
      return {
        ...state,
        weighBridgeWorkCenters: payload,
      };
    case GET_PACK_TYPE_FOR_PURCHASE_ORDER_LINE_ITEM:
      return {
        ...state,
        packTypeForPurchaseOrderLineItem: payload,
      };
    case CREATE_VEHICLE_TRACKING_LINE_ITEM:
      return {
        ...state,
        createVehicleTrackingLineItem: payload,
      };
    case UPDATE_VEHICLE_TRACKING_LINE_ITEM:
      return {
        ...state,
        updateVehicleTrackingLineItem: payload,
      };
    case GET_VEHICLE_TRACKING_LINE_ITEM:
      return {
        ...state,
        vehicleTrackingLineItemList: payload,
      };
    case GET_STORAGE_LOCATIONS_GROUPED_BY_PLANT:
      return {
        ...state,
        storageLocationsGroupedByPlant: payload,
      };
    case CREATE_GRN_FOR_VEHICLE_TRACKING:
      return {
        ...state,
        createGrnForVehicleTrackingResponse: payload,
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
    case GET_TARE_WEIGHT_HISTORY_FOR_VEHICLE_NUMBER:
      return {
        ...state,
        tareWeightHistoryForVehicleNumber: payload,
      };
    case GET_UNIT_OF_MEASUREMENTS:
      return {
        ...state,
        unitOfMeasurements: payload,
      };
    case GET_UNIT_OF_MEASUREMENT_CONVERSIONS:
      if (!payload) return state;
      localStorage.setItem('preferredUomConversions', JSON.stringify(payload));
      return {
        ...state,
        preferredUomConversions: payload,
      };
    case GET_AVAILABLE_QUALITY_CHECKS_FOR_VEHICLE_TRACKING:
      return {
        ...state,
        availableQualityChecksForVehicleTracking: payload,
      };
    case GET_LOG_FOR_QUALITY_CHECKS:
      return {
        ...state,
        getLogDataForQualityCheck: payload,
      };
    case GET_VEHICLE_TRACKING_LINE_ITEM_QUALITY_CHECK_LOG:
      return {
        ...state,
        vehicleTrackingLineItemQualityCheckList: payload,
      };
    case GET_DIMENSION_FOR_QUALITY_CHECK_CREATE_LOG:
      return {
        ...state,
        getDimensionForQualityChecklog: payload,
      };
    case CREATE_VEHICLE_TRACKING_LINE_ITEM_QUALITY_CHECK_LOG:
      return {
        ...state,
        createVehicleTrackingLineItemQualityCheckLog: payload,
      };
    case GET_VEHICLE_TRACKING_LINE_ITEM_REJECTION_LOGS:
      return {
        ...state,
        vehicleTrackingLineItemRejectionLogs: payload,
      };
    case GET_VEHICLE_TRACKING_CHANGE_LOGS:
      return {
        ...state,
        vehicleTrackingChangedLogData: payload,
      };
    case CREATE_VEHICLE_TRACKING_ATTACHMENT:
      return {
        ...state,
        createAttachment: payload,
      };
    case GET_PREFILL_SUGGESTIONS_FOR_VEHICLE_TRACKING_LINE_ITEMS:
      return {
        ...state,
        allInvoiceSuggestionsForVehicleTracking: payload,
      };
    case GET_VEHICLE_TRACKING_ATTACHMENTS:
      return {
        ...state,
        vehicleTrackingAttachments: payload,
      };
    case DELETE_VEHICLE_TRACKING_ATTACHMENT:
      return {
        ...state,
        deleteAttachment: payload,
      };
    case GET_TENANT_FEATURE_FLAGS:
      return {
        ...state,
        tenantFeatureFlags: payload,
      };
    case GET_ASSIGNED_STAGES_FOR_WORKFLOW_ASSIGNED_TO_USER:
      return {
        ...state,
        assignedStagesForWorkflowAssignedToUser: payload,
      };
    case GET_VEHICLE_TRACKING_COMMENTS:
      return {
        ...state,
        vehicleTrackingComments: payload,
      };
    case CREATE_COMMENT_FOR_VEHICLE_TRACKING:
      return {
        ...state,
        createCommentForVehicleTracking: payload,
      };
    case UPLOAD_VEHICLE_TRACKING_ATTACHMENTS:
      return {
        ...state,
        uploadVehicleTrackingAttachments: payload,
      };
    case GET_DOCUMENT_LIST_FOR_VEHICLE_TRACKING:
      return {
        ...state,
        documentListForVehicleTracking: payload,
      };
    default:
      return state;
  }
};

export default vehicleTrackingReducer;
