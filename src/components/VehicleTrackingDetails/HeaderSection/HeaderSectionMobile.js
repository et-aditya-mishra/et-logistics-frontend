import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ReactComponent as BarCodeIcon } from 'src/images/icons/common/barcode.svg';
import { ReactComponent as QrCodeIcon } from 'src/images/icons/common/qrCode.svg';
import { ReactComponent as PrintIcon } from 'src/images/icons/common/print.svg';
import { ReactComponent as PlusIcon } from 'src/images/icons/common/plus.svg';
import { ReactComponent as UploadIcon } from 'src/images/icons/common/upload.svg';
import { ReactComponent as UnHoldIcon } from 'src/images/icons/common/unHoldIcon.svg';
import { ReactComponent as DropdownIcon } from 'src/images/icons/common/dropdownIcon.svg';
import { ReactComponent as CancelVehicleIcon } from 'src/images/icons/common/cancelVehicle.svg';
import { ReactComponent as CloseIcon } from 'src/images/icons/common/close.svg';
import getColorCode from 'src/utils/GetThemeColor';
import { Modal, Alert } from 'react-bootstrap';
import PrintCameraWeightReport from 'src/components/WeightReport/PrintCameraWeightReport';
import InvoiceUploadModal from 'src/components/VehicleTrackingDetails/Invoice/InvoiceUploadModal';
import useHeaderSectionLogic from 'src/components/VehicleTrackingDetails/HeaderSection/useHeaderSectionLogic';
import { useTenantConfigurations } from 'src/utils/hooks/useTenantConfigurations';
import { usePermissions } from 'src/utils/hooks/usePermissions';
import { ACTIONS } from 'src/utils/roles/actions';
import WorkflowStageDropdown from 'src/components/VehicleTrackingDetails/HeaderSection/WorkflowStageDropdown';
import Breadcrumb from 'src/components/Breadcrumb';
import FilterMultiSelect from 'src/utils/FilterMultiSelect';
import { useSetBreadcrumbData } from 'src/utils/SetBreadcrumbData';
import { useLocation, useParams } from 'react-router-dom';
import {
  updateVehicleTrackingOnHold,
  updateVehicleTrackingStatus,
  getReasonsDropdownOptionsForVehicleTracking,
} from 'src/redux/Actions/VehicleTrackingOutward';
import { getVehicleTrackingDetail } from 'src/redux/Actions/VehicleTracking';
import { ReactComponent as BreadcrumbIcon } from 'src/images/icons/common/breadcrumbIcon.svg';
import { ReactComponent as ActiveIcon } from 'src/images/icons/common/activeIcon.svg';

const CANCELLED_STATUS_ID = '5';

const SCANNER_TYPE = {
  BARCODE: '1',
  QR: '2',
  MANUAL: '3',
};

const STATUS_OPTIONS = [
  { id: '1', name: 'Registered' },
  { id: '2', name: 'Scheduled' },
  { id: '3', name: 'In Progress' },
  { id: '4', name: 'Completed' },
  { id: '5', name: 'Cancelled' },
];

const getStatusColor = (statusName) => {
  switch (statusName) {
    case 'Registered':
      return '#124387';
    case 'In Progress':
      return '#F59E0B';
    case 'Completed':
      return '#087F55';
    case 'Cancelled':
      return '#AC1D18';
    case 'Scheduled':
      return '#5B27A4';
    default:
      return '#6c757d';
  }
};

const INITIAL_CANCEL_STATUS_MODAL = {
  show: false,
  reason: null,
  reasonExtraData: '',
  reasonError: '',
  isSubmitting: false,
};

export default function HeaderSectionMobile({
  toggleAddVehicleContentDrawer,
  toggleTargetVsActualForm,
  toggleGrnDrawer,
}) {
  const location = useLocation();
  const dispatch = useDispatch();
  const { vehicleTrackingNumber } = useParams();
  const authReducer = useSelector((state) => state.authReducer);
  const tenantOrganisationId = authReducer?.userData?.organisations?.id;
  const { hasPermission } = usePermissions();
  const { tenantProductConfiguration } = useTenantConfigurations();
  const isScannerEnable = [SCANNER_TYPE.BARCODE, SCANNER_TYPE.QR].includes(
    tenantProductConfiguration?.scanner_type?.id,
  );
  const isQrScanner =
    tenantProductConfiguration?.scanner_type?.id === SCANNER_TYPE.QR;
  const ScannerIcon = isQrScanner ? QrCodeIcon : BarCodeIcon;
  const hasIdentificationCodePrintAccess =
    isScannerEnable &&
    hasPermission(ACTIONS.VEHICLE_TRACKING.IDENTIFICATION_CODE);
  const { reasonsDropdownOptionsForVehicleTracking } = useSelector(
    (state) => state.vehicleTrackingOutwardReducer,
  );

  // Tracks whether the resume vehicle tracking request is in progress.
  const [
    isVehicleTrackingResumeRequestInProgress,
    setIsVehicleTrackingResumeRequestInProgress,
  ] = useState(false);
  const [showBreadcrumb, setShowBreadcrumb] = useState(false);

  const cancelStatusDropdownRef = useRef(null);
  const [showCancelStatusDropdown, setShowCancelStatusDropdown] =
    useState(false);
  const [cancelStatusModal, setCancelStatusModal] = useState(
    INITIAL_CANCEL_STATUS_MODAL,
  );

  const {
    themeColor,
    vehicleNumber,
    vehicleTrackingCode,
    requestedStage,
    requestedStageEntry,
    requestedStageExit,
    isOnHold,
    showCameraWeightReport,
    setShowCameraWeightReport,
    showTargetVsActualAlert,
    setShowVehicleContentAlert,
    showVehicleContentAlert,
    setShowTargetVsActualAlert,
    showInvoiceUploadModal,
    handlePrint,
    handleSkipStage,
    handleMoveToNextStageWithoutTargetVsActualSubmit,
    showVehicleDataAddButton,
    showResumeVehicleTrackingButton,
    isOrganisationAdmin,
    actionButtonAnimation,
    targetVsActualConfig,
    shouldRenderGrnComponent,
    shouldShowInvoiceUploadButton,
    toggleInvoiceUploadModal,
    showEnterExitButton,
    targetVsActualConfigLoaded,
    setShowEmptyLoadAlert,
    showEmptyLoadAlert,
    showEmptyManageLoadAlert,
    setShowEmptyManageLoadAlert,
    showIssueStampTableAlert,
    setShowIssueStampTableAlert,
    showCaptureWeightForOutwardAlert,
    setShowCaptureWeightForOutwardAlert,
    hasCreateVehicleTrackingEnterLogPermission,
    hasCreateVehicleTrackingExitLogPermission,
    hasCreateTargetVsActualPermission,
    isVehicleVerified,
    vehicleTrackingStatus,
    hasUpdateVehicleTrackingCancelStatusPermission,
  } = useHeaderSectionLogic();
  const workflowStageId = requestedStage?.workflow_stage_id;

  useSetBreadcrumbData(location.pathname, vehicleTrackingCode);

  const showExitButton =
    hasCreateVehicleTrackingExitLogPermission &&
    requestedStageEntry &&
    !isOnHold;

  const showEnterButton =
    hasCreateVehicleTrackingEnterLogPermission && !isOnHold;

  const showTargetVsActualButton =
    hasCreateTargetVsActualPermission &&
    requestedStageEntry &&
    !requestedStage?.completed &&
    !isOnHold;

  const isVehicleTrackingCompleted = String(vehicleTrackingStatus?.id) === '4';

  const canChangeStatus =
    hasUpdateVehicleTrackingCancelStatusPermission &&
    !isVehicleTrackingCompleted;

  const canShowCancelStatusDropdown =
    canChangeStatus && showCancelStatusDropdown;

  const cancelStatusReasonOptions = [
    ...(reasonsDropdownOptionsForVehicleTracking?.map((reasonObj) => ({
      value: reasonObj.id,
      label: reasonObj.name,
    })) || []),
    { value: 0, label: 'Others' },
  ];

  const refreshVehicleTrackingDetail = () =>
    dispatch(
      getVehicleTrackingDetail(
        vehicleTrackingNumber,
        tenantOrganisationId,
        workflowStageId,
      ),
    );

  function handleResumeVehicleTracking() {
    if (isVehicleTrackingResumeRequestInProgress) return;
    setIsVehicleTrackingResumeRequestInProgress(true);
    dispatch(
      updateVehicleTrackingOnHold({
        tenant_organisation_id: tenantOrganisationId,
        vehicle_tracking_number: vehicleTrackingNumber,
        is_on_hold: false,
        on_hold_reason: null,
      }),
    )
      .then(refreshVehicleTrackingDetail)
      .finally(() => {
        setIsVehicleTrackingResumeRequestInProgress(false);
      });
  }

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        cancelStatusDropdownRef.current &&
        !cancelStatusDropdownRef.current.contains(event.target)
      ) {
        setShowCancelStatusDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  const handleUpdateVehicleTrackingStatus = (statusId) => {
    if (!canChangeStatus) return;

    dispatch(
      updateVehicleTrackingStatus({
        tenant_organisation_id: tenantOrganisationId,
        vehicle_tracking_number: vehicleTrackingNumber,
        new_status: statusId,
      }),
    ).then(refreshVehicleTrackingDetail);
  };

  // ---------- Cancel status (reason) modal ----------

  const openCancelStatusModal = () => {
    if (!canChangeStatus) return;
    setCancelStatusModal({ ...INITIAL_CANCEL_STATUS_MODAL, show: true });
    // Load reasons up front so the dropdown is populated.
    dispatch(
      getReasonsDropdownOptionsForVehicleTracking(tenantOrganisationId, 1),
    );
  };

  const closeCancelStatusModal = () => {
    if (cancelStatusModal.isSubmitting) return;
    setCancelStatusModal(INITIAL_CANCEL_STATUS_MODAL);
  };

  const isCancelStatusReasonInvalid = () => {
    if (!cancelStatusModal.reason) return true;
    if (
      cancelStatusModal.reason.value === 0 &&
      !cancelStatusModal.reasonExtraData.trim()
    ) {
      return true;
    }
    return false;
  };

  const handleConfirmCancelStatus = async () => {
    if (cancelStatusModal.isSubmitting) return;

    if (isCancelStatusReasonInvalid()) {
      setCancelStatusModal((prev) => ({
        ...prev,
        reasonError:
          prev.reason?.value === 0
            ? 'Please type the reason.'
            : 'Reason is required.',
      }));
      return;
    }

    setCancelStatusModal((prev) => ({
      ...prev,
      isSubmitting: true,
      reasonError: '',
    }));

    try {
      const isOthers = cancelStatusModal.reason.value === 0;

      // Status and reason are saved together in a single API call.
      await dispatch(
        updateVehicleTrackingStatus({
          tenant_organisation_id: tenantOrganisationId,
          vehicle_tracking_number: vehicleTrackingNumber,
          new_status: CANCELLED_STATUS_ID,
          reason_id: isOthers ? null : cancelStatusModal.reason.value,
          reason_extra_data: isOthers
            ? cancelStatusModal.reasonExtraData.trim()
            : null,
        }),
      );

      setCancelStatusModal(INITIAL_CANCEL_STATUS_MODAL);
      refreshVehicleTrackingDetail();
    } catch (error) {
      setCancelStatusModal((prev) => ({ ...prev, isSubmitting: false }));
    }
  };

  return (
    <>
      <div className="header-vehicle-tracking-detail-page-padding">
        <div className="div-flex-column border-bottom">
          <div className="div-space-between header-content-vehicle-tracking-detail-page-padding">
            <div className="div-flex-row cg-10 div-align-center">
              <div
                className={`breadcrumb-container div-flex-row cg-5 div-align-center ${showBreadcrumb ? 'breadcrumb-open' : ''}`}
              >
                {showBreadcrumb && <Breadcrumb />}
                <div
                  role="button"
                  tabIndex={0}
                  aria-label={
                    showBreadcrumb ? 'Collapse breadcrumb' : 'Expand breadcrumb'
                  }
                  className="footer-content-for-component div-align-center"
                  onClick={() => setShowBreadcrumb((prev) => !prev)}
                >
                  <BreadcrumbIcon
                    className={`icon-size-xsm ${showBreadcrumb ? 'rotate-icon-180' : ''}`}
                    color="#9F9F9F"
                  />
                </div>
              </div>

              <div className="div-align-center text-xl text-semi-bold">
                {vehicleNumber} - {vehicleTrackingCode}
              </div>

              {isVehicleVerified && (
                <div className="vehicle-tracking-pill-green">
                  <ActiveIcon className="icon-size-md" />
                  <span className="text-sm ps-1">Verified</span>
                </div>
              )}
            </div>

            <div className="d-flex align-items-center cg-5">
              {requestedStage?.show_vendor_details && (
                <>
                  {hasIdentificationCodePrintAccess && (
                    <ScannerIcon
                      className="cursor-pointer"
                      color={themeColor}
                      width={30}
                      onClick={() => handlePrint(isQrScanner)}
                    />
                  )}
                  <PrintIcon
                    color={themeColor}
                    width={30}
                    onClick={() => setShowCameraWeightReport(true)}
                  />
                </>
              )}
              {showResumeVehicleTrackingButton && (
                <button
                  className={`vehicle-tracking-detail-unhold-btn theme-text-${themeColor} theme-border-color-${themeColor} div-align-center`}
                  onClick={handleResumeVehicleTracking}
                  disabled={isVehicleTrackingResumeRequestInProgress}
                >
                  <span className="text-sm text-semi-bold right-padding border-right">
                    {isVehicleTrackingResumeRequestInProgress
                      ? 'Removing Hold...'
                      : 'Resume Vehicle Tracking'}
                  </span>
                  <UnHoldIcon color={getColorCode(themeColor)} />{' '}
                </button>
              )}
              {showVehicleDataAddButton && !isOnHold && (
                <PlusIcon
                  color={themeColor}
                  className="icon-size-lg"
                  onClick={toggleAddVehicleContentDrawer}
                />
              )}
              {shouldShowInvoiceUploadButton() && (
                <UploadIcon
                  color={themeColor}
                  className="icon-size-big"
                  strokeWidth={2}
                  onClick={toggleInvoiceUploadModal}
                />
              )}
            </div>
          </div>

          <div className="div-space-between cg-5 padding-bottom-10">
            <div className="div-flex-row div-align-center flex-wrap cg-5 rg-5">
              <WorkflowStageDropdown
                themeColor={themeColor}
                dropdownClassName="status-dropdown-container-left"
              />
              <div
                className="position-relative d-inline-block"
                ref={cancelStatusDropdownRef}
              >
                <button
                  type="button"
                  disabled={!canChangeStatus}
                  onClick={() => {
                    if (!canChangeStatus) return;
                    setShowCancelStatusDropdown((prev) => !prev);
                  }}
                  className={`vehicle-tracking-detail-add-vehcile-data-btn theme-text-${themeColor} theme-border-color-${themeColor} div-align-center ${
                    !canChangeStatus ? 'status-readonly' : ''
                  }`}
                  style={!canChangeStatus ? { cursor: 'default' } : undefined}
                >
                  <div className="div-flex-row cg-10 div-align-center">
                    <span
                      className="vehicle-tracking-status-dot"
                      style={{
                        backgroundColor: getStatusColor(
                          vehicleTrackingStatus?.name,
                        ),
                      }}
                    />

                    <span className="text-sm text-medium-bold">
                      {vehicleTrackingStatus?.name || 'Status'}
                    </span>

                    {canChangeStatus && (
                      <DropdownIcon
                        className={`icon-size-10 ${
                          showCancelStatusDropdown ? 'rotate-icon-180' : ''
                        }`}
                        color={getColorCode(themeColor)}
                      />
                    )}
                  </div>
                </button>

                {canShowCancelStatusDropdown && (
                  <div className="status-dropdown-container status-dropdown-container-left">
                    {STATUS_OPTIONS.map((statusOption) => {
                      const isActive =
                        String(vehicleTrackingStatus?.id) === statusOption.id;
                      const isSelectable = [CANCELLED_STATUS_ID].includes(
                        statusOption.id,
                      );
                      const statusColor = isSelectable
                        ? getStatusColor(statusOption.name)
                        : '#9F9F9F';

                      return (
                        <div
                          key={statusOption.id}
                          role="button"
                          tabIndex={isSelectable ? 0 : -1}
                          aria-disabled={!isSelectable}
                          className={`status-dropdown-item cg-10 theme-text-color-${themeColor} text-sm-outfit text-medium-bold ${
                            isActive ? 'status-active' : ''
                          } ${!isSelectable ? 'status-disabled' : ''}`}
                          style={
                            isActive ? { '--status-color': statusColor } : {}
                          }
                          onClick={() => {
                            if (!isSelectable) return;
                            setShowCancelStatusDropdown(false);
                            if (isActive) return;

                            if (statusOption.id === CANCELLED_STATUS_ID) {
                              openCancelStatusModal();
                            } else {
                              handleUpdateVehicleTrackingStatus(
                                statusOption.id,
                              );
                            }
                          }}
                        >
                          <span
                            className="vehicle-tracking-status-dot"
                            style={{ backgroundColor: statusColor }}
                          />

                          <span className="text-sm text-medium-bold">
                            {statusOption.name}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              {showTargetVsActualButton ? (
                targetVsActualConfig.map((config) => (
                  <button
                    key={config.id}
                    className={`vehicle-tracking-detail-add-vehcile-data-btn theme-text-${themeColor} theme-border-color-${themeColor} div-align-center`}
                    onClick={() => toggleTargetVsActualForm(config)}
                  >
                    <span className="text-sm text-semi-bold">
                      {config.title}
                    </span>
                  </button>
                ))
              ) : shouldRenderGrnComponent() && !isOnHold ? (
                <button
                  className={`vehicle-tracking-detail-add-vehcile-data-btn theme-text-${themeColor} theme-border-color-${themeColor} div-align-center`}
                  onClick={() => toggleGrnDrawer(true)}
                >
                  <span className="text-sm">Create GRN</span>
                </button>
              ) : null}
            </div>

            {showEnterExitButton() && (
              <>
                {showExitButton && (
                  <button
                    className={`vehicle-tracking-detail-move-stage-btn div-align-center theme-background-${themeColor} ${actionButtonAnimation ? 'btn-black-animation' : ''}`}
                    onClick={() =>
                      handleMoveToNextStageWithoutTargetVsActualSubmit()
                    }
                    disabled={!targetVsActualConfigLoaded}
                  >
                    <span className="text-sm">
                      Exit {requestedStage?.workflow_stage_name}
                    </span>
                  </button>
                )}
                {!requestedStageEntry && !requestedStageExit && (
                  <div className="div-flex-row cg-5">
                    {isOrganisationAdmin && !isOnHold && (
                      <button
                        className={`vehicle-tracking-detail-move-stage-btn div-align-center theme-background-${themeColor}`}
                        onClick={handleSkipStage}
                      >
                        <span className="text-sm">Skip</span>
                      </button>
                    )}
                    {showEnterButton && (
                      <button
                        className={`vehicle-tracking-detail-move-stage-btn div-align-center theme-background-${themeColor} ${actionButtonAnimation ? 'btn-black-animation' : ''}`}
                        onClick={() =>
                          handleMoveToNextStageWithoutTargetVsActualSubmit()
                        }
                      >
                        <span className="text-sm">
                          Enter {requestedStage?.workflow_stage_name}
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      <Modal
        show={showCameraWeightReport}
        backdrop="static"
        keyboard={false}
        centered
        size="xl"
      >
        <div className="div-flex-column">
          <div className="div-flex-column rg-10">
            <div id="quotation-content">
              <PrintCameraWeightReport
                setShowCameraWeightReport={setShowCameraWeightReport}
              />
            </div>
          </div>
        </div>
      </Modal>

      <Modal
        show={showTargetVsActualAlert}
        onHide={() => setShowTargetVsActualAlert(false)}
      >
        <Alert severity="info" className="m-0">
          Please enter the Target vs Actual data to exit the stage.
        </Alert>
      </Modal>

      <Modal
        show={showVehicleContentAlert}
        onHide={() => setShowVehicleContentAlert(false)}
      >
        <Alert severity="info" className="m-0">
          Please add vehicle content to exit the stage.
        </Alert>
      </Modal>

      <Modal
        show={showEmptyLoadAlert}
        onHide={() => setShowEmptyLoadAlert(false)}
      >
        <Alert severity="info" className="m-0">
          Please create load to exit the stage.
        </Alert>
      </Modal>

      <Modal
        show={showEmptyManageLoadAlert}
        onHide={() => setShowEmptyManageLoadAlert(false)}
      >
        <Alert severity="info" className="m-0">
          Please manage all load to exit the stage.
        </Alert>
      </Modal>

      <Modal
        show={showIssueStampTableAlert}
        onHide={() => setShowIssueStampTableAlert(false)}
      >
        <Alert severity="info" className="m-0">
          Please complete issue stamp table to exit the stage.
        </Alert>
      </Modal>

      <Modal
        show={showCaptureWeightForOutwardAlert}
        onHide={() => setShowCaptureWeightForOutwardAlert(false)}
      >
        <Alert severity="info" className="m-0">
          Please capture weight for outward loads to exit the stage.
        </Alert>
      </Modal>

      <Modal
        show={cancelStatusModal.show}
        onHide={closeCancelStatusModal}
        centered
      >
        <Modal.Header className="div-space-between div-align-center">
          <Modal.Title className="text-sm text-semi-bold">
            Reason For Cancellation
          </Modal.Title>
          <button
            type="button"
            className="icon-btn-none div-align-center"
            onClick={closeCancelStatusModal}
            disabled={cancelStatusModal.isSubmitting}
            aria-label="Close"
          >
            <CloseIcon className="icon-size-sm" color="#9F9F9F" />
          </button>
        </Modal.Header>
        <Modal.Body>
          <div className="div-flex-column rg-10">
            <div className="div-flex-center" style={{ padding: '2px 0' }}>
              <CancelVehicleIcon width="100%" height="auto" />
            </div>

            <div className="div-flex-column rg-5">
              <span className="text-sm text-semi-bold">Reason *</span>
              <div className="input-wrapper">
                <FilterMultiSelect
                  isMulti={false}
                  name="cancelStatusReason"
                  className={`multi-select-input-section ${
                    cancelStatusModal.reasonError ? 'form-input-error' : ''
                  }`}
                  classNamePrefix="react-select"
                  placeholder="Select Reason"
                  options={cancelStatusReasonOptions}
                  value={cancelStatusModal.reason}
                  onChange={(selectedOption) =>
                    setCancelStatusModal((prev) => ({
                      ...prev,
                      reason: selectedOption || null,
                      reasonExtraData: '',
                      reasonError: '',
                    }))
                  }
                />
                <span className="form-input-section-icon">
                  <DropdownIcon
                    className="icon-size-10"
                    color={getColorCode(themeColor)}
                  />
                </span>
              </div>

              {cancelStatusModal.reason?.value === 0 && (
                <input
                  name="reasonExtraData"
                  className="form-input-section"
                  type="text"
                  placeholder="Type Reason"
                  value={cancelStatusModal.reasonExtraData}
                  onChange={(e) =>
                    setCancelStatusModal((prev) => ({
                      ...prev,
                      reasonExtraData: e.target.value,
                      reasonError: '',
                    }))
                  }
                />
              )}

              {cancelStatusModal.reasonError && (
                <span className="text-xs" style={{ color: 'red' }}>
                  {cancelStatusModal.reasonError}
                </span>
              )}
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button
            type="button"
            className={`common-btn-outlined border-${themeColor} text-sm`}
            onClick={closeCancelStatusModal}
            disabled={cancelStatusModal.isSubmitting}
          >
            Back
          </button>
          <button
            type="button"
            className={`vehicle-tracking-detail-move-stage-btn div-align-center theme-background-${themeColor}`}
            onClick={handleConfirmCancelStatus}
            disabled={cancelStatusModal.isSubmitting}
          >
            <span className="text-sm">
              {cancelStatusModal.isSubmitting
                ? 'Cancelling...'
                : 'Confirm Cancel'}
            </span>
          </button>
        </Modal.Footer>
      </Modal>

      <InvoiceUploadModal
        show={showInvoiceUploadModal}
        onHide={toggleInvoiceUploadModal}
      />
    </>
  );
}
