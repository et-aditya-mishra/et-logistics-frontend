import {
  getUnitOfMeasurementConversionsApi,
  getDocumentListForVehicleTrackingApi,
  getBillToPartyDropdownOptionsApi,
  getVehicleTrackingListApi,
  getCameraWeightReportForVehicleTrackingLoadApi,
  getCameraWeightReportApi,
  getVehicleTrackingChangeLogsApi,
  createUpcomingWorkflowStageRequestApi,
  getWorkflowStagesDataForUpcomingStageRequestApi,
  skipAndMoveVtToAnotherWsApi,
  getNextAvailableWorkflowStagesApi,
  getPrefillSuggestionsForVehicleTrackingLineItemsApi,
  getPackTypeForPurchaseOrderLineItemApi,
  updateVehicleTrackingLineItemApi,
  createVehicleTrackingLineItemApi,
  getTareWeightHistoryForVehicleNumberApi,
  getWeighBridgeWorkCentersApi,
  captureVehicleWeightApi,
  createTargetVsActualLogsApi,
  getTargetVsActualForConfigApi,
  getUpcomingWorkflowStageRequestApi,
  getUnitOfMeasurementsApi,
  getPurchaseOrderListApi,
  getAvailableQualityChecksForVehicleTrackingApi,
  getVehicleTrackingLineItemRejectionLogsApi,
  createVehicleTrackingLineItemRejectionLogApi,
  getLogForQualityCheckApi,
  getVehicleTrackingLineItemQualityCheckLogApi,
  getDimensionForQualityCheckCreateLogApi,
  createVehicleTrackingLineItemQualityCheckLogApi,
  deleteVehicleTrackingAttachmentApi,
  createVehicleTrackingAttachmentApi,
  getAvailableStagesForWorkflowAssignedToUserApi,
  skipStageApi,
  moveToNextStageApi,
  getVehicleTrackingLineItemsApi,
  getTimelineApi,
  getTargetVsActualConfigForWorkflowStageApi,
  getPoItemsApi,
  getBarcodeApi,
  getVehicleTrackingDetailApi,
  getStorageLocationsApi,
  createGrnForVehicleTrackingApi,
  uploadVehicleTrackingAttachmentsApi,
  createCommentForVehicleTrackingApi,
  getVehicleTrackingCommentsApi,
  getVehicleTrackingAttachmentsApi,
  getPlantsApi,
  getAssignedStagesApi,
} from 'src/api/vehicleTracking';
import { getTenantFeatureFlagsApi } from 'src/api/tenant';
import {
  GET_UNIT_OF_MEASUREMENT_CONVERSIONS,
  GET_DOCUMENT_LIST_FOR_VEHICLE_TRACKING,
  GET_BILL_TO_PARTY_DROPDOWN_OPTIONS,
  GET_VEHICLE_TRACKING_LIST,
  RESET_VEHICLE_TRACKING_DETAILS,
  GET_CAMERA_WEIGHT_REPORT_DATA,
  RESET_TIMELINE,
  GET_VEHICLE_TRACKING_CHANGE_LOGS,
  CREATE_UPCOMING_WORKFLOW_STAGE_REQUEST,
  GET_WORKFLOW_STAGES_DATA_FOR_UPCOMING_STAGE_REQUEST,
  SKIP_AND_MOVE_VT_TO_ANOTHER_WS,
  GET_NEXT_AVAILABLE_WORKFLOW_STAGES,
  GET_PREFILL_SUGGESTIONS_FOR_VEHICLE_TRACKING_LINE_ITEMS,
  GET_TENANT_FEATURE_FLAGS,
  GET_PACK_TYPE_FOR_PURCHASE_ORDER_LINE_ITEM,
  UPDATE_VEHICLE_TRACKING_LINE_ITEM,
  CREATE_VEHICLE_TRACKING_LINE_ITEM,
  GET_TARE_WEIGHT_HISTORY_FOR_VEHICLE_NUMBER,
  GET_WEIGH_BRIDGE_WORK_CENTERS,
  CAPTURE_VEHICLE_WEIGHT,
  CREATE_TARGET_VS_ACTUAL_LOGS,
  GET_TARGET_VS_ACTUAL_FOR_CONFIG,
  GET_UPCOMING_WORKFLOW_STAGE_REQUEST,
  GET_UNIT_OF_MEASUREMENTS,
  GET_PO_LIST,
  GET_AVAILABLE_QUALITY_CHECKS_FOR_VEHICLE_TRACKING,
  GET_VEHICLE_TRACKING_LINE_ITEM_REJECTION_LOGS,
  CREATE_VEHICLE_TRACKING_LINE_ITEM_REJECTION_LOG,
  GET_LOG_FOR_QUALITY_CHECKS,
  GET_VEHICLE_TRACKING_LINE_ITEM_QUALITY_CHECK_LOG,
  GET_DIMENSION_FOR_QUALITY_CHECK_CREATE_LOG,
  CREATE_VEHICLE_TRACKING_LINE_ITEM_QUALITY_CHECK_LOG,
  DELETE_VEHICLE_TRACKING_ATTACHMENT,
  CREATE_VEHICLE_TRACKING_ATTACHMENT,
  GET_ASSIGNED_STAGES_FOR_WORKFLOW_ASSIGNED_TO_USER,
  SKIP_STAGE,
  MOVE_TO_NEXT_STAGE,
  GET_VEHICLE_TRACKING_LINE_ITEM,
  GET_TIMELINE,
  GET_TARGET_VS_ACTUAL_CONFIG_FOR_WORKFLOW_STAGE,
  GET_PO_ITEMS,
  GET_BARCODE,
  GET_VEHICLE_TRACKING_DETAILS,
  API_FAILED,
  GET_STORAGE_LOCATIONS_GROUPED_BY_PLANT,
  CREATE_GRN_FOR_VEHICLE_TRACKING,
  UPLOAD_VEHICLE_TRACKING_ATTACHMENTS,
  CREATE_COMMENT_FOR_VEHICLE_TRACKING,
  GET_VEHICLE_TRACKING_COMMENTS,
  GET_VEHICLE_TRACKING_ATTACHMENTS,
  GET_PLANTS,
  GET_ASSIGNED_STAGES,
} from 'src/redux/Actions/Type';

export function getPoItems(
  vehicleTrackingNumber,
  poID,
  tenantOrganisationId,
  workflowStageId,
) {
  return (dispatch) =>
    getPoItemsApi(
      vehicleTrackingNumber,
      poID,
      tenantOrganisationId,
      workflowStageId,
    ).then((data) => {
      dispatch({
        type: GET_PO_ITEMS,
        payload: data,
      });
      return Promise.resolve(data);
    });
}

export const getTimelineData =
  (vehicleTrackingNumber, tenantOrganisationId) => (dispatch) =>
    getTimelineApi(vehicleTrackingNumber, tenantOrganisationId).then((data) => {
      dispatch({
        type: GET_TIMELINE,
        payload: data,
      });
      return Promise.resolve(data);
    });

export const resetTimelineData = () => ({
  type: RESET_TIMELINE,
});

export const getWorkflowStagesDataForUpcomingStageRequest =
  (vehicleTrackingNumber, tenantOrganisationId) => (dispatch) =>
    getWorkflowStagesDataForUpcomingStageRequestApi(
      vehicleTrackingNumber,
      tenantOrganisationId,
    ).then((data) => {
      dispatch({
        type: GET_WORKFLOW_STAGES_DATA_FOR_UPCOMING_STAGE_REQUEST,
        payload: data,
      });
    });

export const getUpcomingWorkflowStageRequest =
  (vehicleTrackingNumber, tenantOrganisationId) => (dispatch) =>
    getUpcomingWorkflowStageRequestApi(
      vehicleTrackingNumber,
      tenantOrganisationId,
    ).then((data) => {
      dispatch({
        type: GET_UPCOMING_WORKFLOW_STAGE_REQUEST,
        payload: data,
      });
    });

export const createUpcomingWorkflowStageRequest =
  (moveToNextStageData) => (dispatch) =>
    createUpcomingWorkflowStageRequestApi(moveToNextStageData).then((data) => {
      dispatch({
        type: CREATE_UPCOMING_WORKFLOW_STAGE_REQUEST,
        payload: data,
      });
    });

export function getVehicleTrackingDetail(
  vehicleTrackingNumber,
  tenantOrganisationId,
  workflowStageId,
) {
  return async (dispatch) => {
    try {
      const data = await getVehicleTrackingDetailApi(
        vehicleTrackingNumber,
        tenantOrganisationId,
        workflowStageId,
      );
      dispatch({
        type: GET_VEHICLE_TRACKING_DETAILS,
        payload: data,
      });
      return Promise.resolve(data);
    } catch (error) {
      dispatch({
        type: API_FAILED,
        payload: {
          id: 'VEHICLE_TRACKING_NOT_FOUND',
          message:
            'Vehicle tracking details not found. Please verify the vehicle UUID or try again.',
          errorList: error?.response?.data || [],
        },
      });
      return Promise.reject(error);
    }
  };
}

export const resetVehicleTrackingDetails = () => ({
  type: RESET_VEHICLE_TRACKING_DETAILS,
});

export function getTargetVsActualForConfig(
  tenantOrganisationId,
  vehicleTrackingNumber,
  configId,
  weightBridgeEventUUID,
) {
  return (dispatch) =>
    getTargetVsActualForConfigApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
      configId,
      weightBridgeEventUUID,
    ).then((data) => {
      dispatch({
        type: GET_TARGET_VS_ACTUAL_FOR_CONFIG,
        payload: data,
      });
      return Promise.resolve(data);
    });
}

export function getPurchaseOrderList(
  vehicleTrackingNumber,
  tenantOrganisationId,
  workflowStageId,
) {
  return (dispatch) =>
    getPurchaseOrderListApi(
      vehicleTrackingNumber,
      tenantOrganisationId,
      workflowStageId,
    ).then((data) => {
      dispatch({
        type: GET_PO_LIST,
        payload: data,
      });
    });
}

export const skipStage =
  (skipTimeLineStageData, tenantOrganisationId) => (dispatch) =>
    skipStageApi(skipTimeLineStageData, tenantOrganisationId).then((data) => {
      dispatch({
        type: SKIP_STAGE,
        payload: data,
      });
    });

export const moveToNextStage = (moveToNextStageData) => (dispatch) =>
  moveToNextStageApi(moveToNextStageData).then((data) => {
    dispatch({
      type: MOVE_TO_NEXT_STAGE,
      payload: data,
    });
  });

export const getBarcode =
  (organisationId, vehicleTrackingNumber) => (dispatch) =>
    getBarcodeApi(organisationId, vehicleTrackingNumber).then((data) => {
      dispatch({
        type: GET_BARCODE,
        payload: data,
      });
      return Promise.resolve(data);
    });

export const getAssignedStages = (profileId, directions) => (dispatch) =>
  getAssignedStagesApi(profileId, directions).then((data) => {
    dispatch({
      type: GET_ASSIGNED_STAGES,
      payload: data,
    });
  });

export const getTargetVsActualConfigForWorkflowStage =
  (workflowStageId, vehicleTrackingNumber) => (dispatch) =>
    getTargetVsActualConfigForWorkflowStageApi(
      workflowStageId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_TARGET_VS_ACTUAL_CONFIG_FOR_WORKFLOW_STAGE,
        payload: data,
      });
      return Promise.resolve(data);
    });

export const createTargetVsActualLogs = (data) => (dispatch) =>
  createTargetVsActualLogsApi(data).then((payloadData) => {
    dispatch({
      type: CREATE_TARGET_VS_ACTUAL_LOGS,
      payload: payloadData,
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

export function getNextAvailableWorkflowStages(
  tenantOrganisationId,
  vehicleTrackingNumber,
) {
  return (dispatch) => {
    getNextAvailableWorkflowStagesApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_NEXT_AVAILABLE_WORKFLOW_STAGES,
        payload: data,
      });
    });
  };
}

export function skipAndMoveVtToAnotherWs(
  tenantOrganisationId,
  vehicleTrackingNumber,
  requestedWorkflowStageId,
) {
  return (dispatch) =>
    skipAndMoveVtToAnotherWsApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
      requestedWorkflowStageId,
    ).then((data) => {
      dispatch({
        type: SKIP_AND_MOVE_VT_TO_ANOTHER_WS,
        payload: data,
      });
      return Promise.resolve(data);
    });
}

export function captureVehicleWeight(
  tenantOrganisationId,
  vehicleTrackingNumber,
  fieldType,
  tableName,
  workflowStageId,
  workCenterId,
  weightBridgeEventUUID,
  vtLoadHeaderUniqueNumber,
) {
  return (dispatch) => {
    captureVehicleWeightApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
      fieldType,
      tableName,
      workflowStageId,
      workCenterId,
      weightBridgeEventUUID,
      vtLoadHeaderUniqueNumber,
    ).then((data) => {
      dispatch({
        type: CAPTURE_VEHICLE_WEIGHT,
        payload: data,
      });
    });
  };
}

export function getCameraWeightReport(
  tenantOrganisationId,
  vehicleTrackingNumber,
) {
  return (dispatch) => {
    dispatch({
      type: GET_CAMERA_WEIGHT_REPORT_DATA,
      payload: {},
    });
    return getCameraWeightReportApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_CAMERA_WEIGHT_REPORT_DATA,
        payload: data,
      });
      return Promise.resolve(data);
    });
  };
}

export function getCameraWeightReportForVehicleTrackingLoad(
  tenantOrganisationId,
  vehicleTrackingNumber,
  vtLoadHeaderUniqueNumber,
) {
  return (dispatch) => {
    dispatch({
      type: GET_CAMERA_WEIGHT_REPORT_DATA,
      payload: {},
    });
    return getCameraWeightReportForVehicleTrackingLoadApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
      vtLoadHeaderUniqueNumber,
    ).then((data) => {
      dispatch({
        type: GET_CAMERA_WEIGHT_REPORT_DATA,
        payload: data,
      });
      return Promise.resolve(data);
    });
  };
}

export function getWeighBridgeWorkCenters(
  tenantOrganisationId,
  workCenterType,
) {
  return (dispatch) =>
    getWeighBridgeWorkCentersApi(tenantOrganisationId, workCenterType).then(
      (data) => {
        dispatch({
          type: GET_WEIGH_BRIDGE_WORK_CENTERS,
          payload: data,
        });
        return Promise.resolve(data);
      },
    );
}

export const createVehicleTrackingLineItem = (createData) => (dispatch) =>
  createVehicleTrackingLineItemApi(createData).then((data) => {
    dispatch({
      type: CREATE_VEHICLE_TRACKING_LINE_ITEM,
      payload: data,
    });
    return Promise.resolve(data);
  });

export const updateVehicleTrackingLineItem = (updateData) => (dispatch) =>
  updateVehicleTrackingLineItemApi(updateData).then((data) => {
    dispatch({
      type: UPDATE_VEHICLE_TRACKING_LINE_ITEM,
      payload: data,
    });
    return Promise.resolve(data);
  });

export function getVehicleTrackingLineItems(
  tenantOrganisationId,
  vehicleTrackingNumber,
) {
  return (dispatch) =>
    getVehicleTrackingLineItemsApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_VEHICLE_TRACKING_LINE_ITEM,
        payload: data,
      });
      return Promise.resolve(data);
    });
}

export function getStorageLocations(tenantOrganisationId, plantIds) {
  return (dispatch) => {
    getStorageLocationsApi(tenantOrganisationId, plantIds).then((data) => {
      dispatch({
        type: GET_STORAGE_LOCATIONS_GROUPED_BY_PLANT,
        payload: data,
      });
    });
  };
}

export const createGrnForVehicleTracking = (payload) => (dispatch) =>
  createGrnForVehicleTrackingApi(payload).then((data) => {
    dispatch({
      type: CREATE_GRN_FOR_VEHICLE_TRACKING,
      payload: data,
    });
  });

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

export const getPackTypeForPurchaseOrderLineItem =
  (tenantOrganisationId, purchaseOrderLineItemId) => (dispatch) =>
    getPackTypeForPurchaseOrderLineItemApi(
      tenantOrganisationId,
      purchaseOrderLineItemId,
    ).then((data) => {
      dispatch({
        type: GET_PACK_TYPE_FOR_PURCHASE_ORDER_LINE_ITEM,
        payload: data,
      });
    });

export function getTareWeightHistoryForVehicleNumber(
  tenantOrganisationId,
  vehicleTrackingNumber,
) {
  return (dispatch) =>
    getTareWeightHistoryForVehicleNumberApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_TARE_WEIGHT_HISTORY_FOR_VEHICLE_NUMBER,
        payload: data,
      });
      return Promise.resolve(data);
    });
}

export const getUnitOfMeasurements =
  (tenantOrganisationId, searchTerm) => (dispatch) =>
    getUnitOfMeasurementsApi(tenantOrganisationId, searchTerm).then((data) => {
      dispatch({
        type: GET_UNIT_OF_MEASUREMENTS,
        payload: data,
      });
    });

export const getUnitOfMeasurementConversions =
  (tenantOrganisationId, unitOfMeasurementId) => (dispatch) =>
    getUnitOfMeasurementConversionsApi(
      tenantOrganisationId,
      unitOfMeasurementId,
    ).then((data) => {
      dispatch({
        type: GET_UNIT_OF_MEASUREMENT_CONVERSIONS,
        payload: data,
      });
      return Promise.resolve(data);
    });

export const getQualityCheckVehicleTrackingList =
  (tenantOrganisationId, vehicleTrackingNumber) => (dispatch) =>
    getAvailableQualityChecksForVehicleTrackingApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_AVAILABLE_QUALITY_CHECKS_FOR_VEHICLE_TRACKING,
        payload: data,
      });
    });

export const createVehicleTrackingLineItemRejectionLog =
  (tenantOrganisationId, vehicleTrackingLineItemId, quantity) => (dispatch) =>
    createVehicleTrackingLineItemRejectionLogApi(
      tenantOrganisationId,
      vehicleTrackingLineItemId,
      quantity,
    ).then((data) => {
      dispatch({
        type: CREATE_VEHICLE_TRACKING_LINE_ITEM_REJECTION_LOG,
        payload: data,
      });
    });

export const getVehicleTrackingLineItemRejectionLogs =
  (vehicleTrackingNumber, tenantOrganisationId) => (dispatch) =>
    getVehicleTrackingLineItemRejectionLogsApi(
      vehicleTrackingNumber,
      tenantOrganisationId,
    ).then((data) => {
      dispatch({
        type: GET_VEHICLE_TRACKING_LINE_ITEM_REJECTION_LOGS,
        payload: data,
      });
    });

export const getVehicleTrackingLineItemQualityCheckLog =
  (tenantOrganisationId, qualityCheckId, vehicleTrackingNumber) => (dispatch) =>
    getVehicleTrackingLineItemQualityCheckLogApi(
      tenantOrganisationId,
      qualityCheckId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_VEHICLE_TRACKING_LINE_ITEM_QUALITY_CHECK_LOG,
        payload: data,
      });
    });

export const getDimensionForQualityCheckCreateLog =
  (tenantOrganisationId, qualityCheckId, vehicleTrackingNumber) => (dispatch) =>
    getDimensionForQualityCheckCreateLogApi(
      tenantOrganisationId,
      qualityCheckId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_DIMENSION_FOR_QUALITY_CHECK_CREATE_LOG,
        payload: data,
      });
    });

export const createVehicleTrackingLineItemQualityCheckLog =
  (createData) => (dispatch) =>
    createVehicleTrackingLineItemQualityCheckLogApi(createData).then((data) => {
      dispatch({
        type: CREATE_VEHICLE_TRACKING_LINE_ITEM_QUALITY_CHECK_LOG,
        payload: data,
      });
      return Promise.resolve(data);
    });

export const getLogForQualityCheck =
  (tenantOrganisationId, qualityCheckId) => (dispatch) =>
    getLogForQualityCheckApi(tenantOrganisationId, qualityCheckId).then(
      (data) => {
        dispatch({
          type: GET_LOG_FOR_QUALITY_CHECKS,
          payload: data,
        });
      },
    );

export const getTenantFeatureFlags = (tenantId) => (dispatch) =>
  getTenantFeatureFlagsApi(tenantId)
    .then((data) => {
      dispatch({
        type: GET_TENANT_FEATURE_FLAGS,
        payload: data,
      });
      return data;
    })
    .catch((error) => {
      throw error; // Re-throw so calling code can handle
    });

export const getVehicleTrackingChangeLogs =
  (tenantOrganisationId, vehicleTrackingNumber) => (dispatch) =>
    getVehicleTrackingChangeLogsApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_VEHICLE_TRACKING_CHANGE_LOGS,
        payload: data,
      });
    });

export const createVehicleTrackingAttachment = (formData) => (dispatch) =>
  createVehicleTrackingAttachmentApi(formData)
    .then((data) => {
      dispatch({
        type: CREATE_VEHICLE_TRACKING_ATTACHMENT,
        payload: data,
      });
      return data;
    })
    .catch((error) => {
      throw error;
    });

export const getPrefillSuggestionsForVehicleTrackingLineItems =
  (tenantOrganisationId, vehicleTrackingNumber) => (dispatch) =>
    getPrefillSuggestionsForVehicleTrackingLineItemsApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
    )
      .then((data) => {
        dispatch({
          type: GET_PREFILL_SUGGESTIONS_FOR_VEHICLE_TRACKING_LINE_ITEMS,
          payload: data,
        });
        return data;
      })
      .catch((error) => {
        throw error;
      });

export function getVehicleTrackingAttachments(
  tenantOrganisationId,
  vehicleTrackingNumber,
  attachmentType,
) {
  return (dispatch) =>
    getVehicleTrackingAttachmentsApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
      attachmentType,
    )
      .then((data) => {
        dispatch({
          type: GET_VEHICLE_TRACKING_ATTACHMENTS,
          payload: data,
        });
        return data;
      })
      .catch((error) => {
        throw error;
      });
}

export const deleteVehicleTrackingAttachment =
  (tenantOrganisationId, attachmentId) => (dispatch) =>
    deleteVehicleTrackingAttachmentApi(tenantOrganisationId, attachmentId)
      .then((data) => {
        dispatch({
          type: DELETE_VEHICLE_TRACKING_ATTACHMENT,
          payload: data,
        });
        return data;
      })
      .catch((error) => {
        throw error;
      });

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

export const getVehicleTrackingComments =
  (tenantOrganisationId, vehicleTrackingNumber) => (dispatch) =>
    getVehicleTrackingCommentsApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
    ).then((data) => {
      dispatch({
        type: GET_VEHICLE_TRACKING_COMMENTS,
        payload: data,
      });
      return Promise.resolve(data);
    });

export const createCommentForVehicleTracking = (commentData) => (dispatch) =>
  createCommentForVehicleTrackingApi(commentData).then((data) => {
    dispatch({
      type: CREATE_COMMENT_FOR_VEHICLE_TRACKING,
      payload: data,
    });
    return Promise.resolve(data);
  });

export const uploadVehicleTrackingAttachments = (fileData) => (dispatch) =>
  uploadVehicleTrackingAttachmentsApi(fileData).then((data) => {
    dispatch({
      type: UPLOAD_VEHICLE_TRACKING_ATTACHMENTS,
      payload: data,
    });
    return Promise.resolve(data);
  });

export const getDocumentListForVehicleTracking =
  (tenantOrganisationId, vehicleTrackingNumber, searchTerm) => (dispatch) =>
    getDocumentListForVehicleTrackingApi(
      tenantOrganisationId,
      vehicleTrackingNumber,
      searchTerm,
    ).then((data) => {
      dispatch({
        type: GET_DOCUMENT_LIST_FOR_VEHICLE_TRACKING,
        payload: data,
      });
      return Promise.resolve(data);
    });
