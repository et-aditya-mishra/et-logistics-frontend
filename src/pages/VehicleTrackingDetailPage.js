import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useMediaQuery } from '@mui/system';
import { Drawer } from '@mui/material';
import { Col } from 'react-bootstrap';
import Spinner from 'react-bootstrap/Spinner';
import {
  getTimelineData,
  resetVehicleTrackingDetails,
} from 'src/redux/Actions/VehicleTracking';
import VehicleTrackingDetailSection from 'src/components/VehicleTrackingDetails/VehicleTrackingDetailSection';
import HeaderSectionWrapper from 'src/components/VehicleTrackingDetails/HeaderSection/HeaderSectionWrapper';
import VehicleTrackingTimelineDesktop from 'src/components/VehicleTrackingDetails/VehicleTrackingTimeLine/VehicleTrackingTimelineDesktop';
import VehicleTrackingContentFormWrapper from 'src/components/VehicleTrackingDetails/VehicleTrackingContentForm/VehicleTrackingContentFormWrapper';
import TargetVsActualFormWrapper from 'src/components/VehicleTrackingDetails/TargetVsActualForm/TargetVsActualFormWrapper';
import GoodsReceivedNotesWrapper from 'src/components/VehicleTrackingDetails/GoodsReceivedNotesForm/GoodsReceivedNotesWrapper';
import 'src/style/targetvsactualv2.css';
import 'src/style/vehicleTrackingDetail.css';

function VehicleTrackingDetailPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { vehicleTrackingNumber } = useParams();
  const workflowStageId = location.state?.workflowStageId;
  const authReducer = useSelector((state) => state.authReducer);
  const organisationId = authReducer.userData.organisations?.id;
  const isMobile = useMediaQuery('(max-width:600px)');

  // Links that only carry the vehicle tracking number (list, new tab, shared
  // link) have no workflow stage in router state. Open those at the vehicle's
  // current workflow stage and keep it in router state for the page below.
  useEffect(() => {
    if (workflowStageId || !organisationId) return undefined;

    let isCancelled = false;
    dispatch(getTimelineData(vehicleTrackingNumber, organisationId))
      .then((data) => {
        if (isCancelled) return;
        // The backend keeps vehicle_tracking.workflow_stage on the last stage
        // the vehicle entered (or the first stage before any log exists). The
        // timeline lists one entry per entry log, followed by upcoming stages.
        const timeline = Array.isArray(data?.timeline) ? data.timeline : [];
        const enteredWorkflowStages = timeline.filter(
          (timelineEntry) => timelineEntry?.logs?.entry_timestamp,
        );
        const currentWorkflowStageId = (
          enteredWorkflowStages[enteredWorkflowStages.length - 1] ?? timeline[0]
        )?.workflow_stage_id;
        if (!currentWorkflowStageId) {
          navigate('/vehicle-tracking-list/', { replace: true });
          return;
        }
        navigate(`/vehicle-tracking/${vehicleTrackingNumber}`, {
          replace: true,
          state: { workflowStageId: currentWorkflowStageId },
        });
      })
      .catch(() => {
        // redirect user to stations page if vehicle tracking not found
        if (!isCancelled)
          navigate('/vehicle-tracking-list/', { replace: true });
      });

    return () => {
      isCancelled = true;
    };
  }, [
    dispatch,
    navigate,
    vehicleTrackingNumber,
    organisationId,
    workflowStageId,
  ]);

  // Clear the details when leaving the page (or opening another vehicle
  // tracking) so the next one never reads the previous one's requested stage.
  useEffect(
    () => () => {
      dispatch(resetVehicleTrackingDetails());
    },
    [dispatch, vehicleTrackingNumber],
  );

  const [openAddVehicleContentDrawer, setOpenAddVehicleContentDrawer] =
    useState(false);
  const [isGrnDrawerOpen, setIsGrnDrawerOpen] = useState(false);
  const [selectedTargetVsActualConfig, setOpenTargetVsActualForm] = useState(
    {},
  );

  const toggleGrnDrawer = (state) => {
    setIsGrnDrawerOpen(state ?? !isGrnDrawerOpen);
  };

  const toggleAddVehicleContentDrawer = () => {
    setOpenAddVehicleContentDrawer((prev) => !prev);
  };

  const toggleTargetVsActualForm = (config) => {
    setOpenTargetVsActualForm(config);
  };

  const handleVehicleContentDrawerClose = () => {
    setOpenAddVehicleContentDrawer(false);
  };

  if (!workflowStageId) {
    return (
      <div className="page-layout div-align-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </div>
    );
  }

  return (
    <>
      <div className="page-layout">
        <HeaderSectionWrapper
          toggleAddVehicleContentDrawer={toggleAddVehicleContentDrawer}
          toggleTargetVsActualForm={toggleTargetVsActualForm}
          toggleGrnDrawer={toggleGrnDrawer}
        />

        <div
          className={`d-flex ${isMobile ? 'main-vehicle-tracking-detail-v2-form-container' : 'main-vehicle-tracking-detail-v2-container justify-content-center'}`}
        >
          {!isMobile && (
            <Col xxxl={2} xxl={2} xl={2} sm={2} xs={2} md={2} lg={2}>
              <VehicleTrackingTimelineDesktop
                workFlowStageId={workflowStageId}
              />
            </Col>
          )}
          <Col xxxl={10} xxl={10} xl={10} sm={10} xs={10} md={10} lg={10}>
            <VehicleTrackingDetailSection
              vehicleTrackingNumber={vehicleTrackingNumber}
              workflowStageId={workflowStageId}
              vehicleFormFunction={toggleAddVehicleContentDrawer}
            />
          </Col>
        </div>
      </div>

      <Drawer
        anchor="right"
        open={Boolean(openAddVehicleContentDrawer)}
        onClose={handleVehicleContentDrawerClose}
        ModalProps={{ keepMounted: false }}
        sx={{ zIndex: 1 }}
        PaperProps={{ sx: { width: isMobile ? '100%' : '80%' } }}
      >
        <VehicleTrackingContentFormWrapper
          toggleAddVehicleContentDrawer={handleVehicleContentDrawerClose}
        />
      </Drawer>

      <Drawer
        anchor="right"
        open={Object.keys(selectedTargetVsActualConfig || {}).length > 0}
        onClose={() => toggleTargetVsActualForm({})}
        ModalProps={{ keepMounted: false }}
        sx={{ zIndex: 1 }}
        PaperProps={{ sx: { width: isMobile ? '100%' : '80%' } }}
      >
        <TargetVsActualFormWrapper
          toggleTargetVsActualForm={toggleTargetVsActualForm}
          selectedTargetVsActualConfig={selectedTargetVsActualConfig}
        />
      </Drawer>

      <Drawer
        anchor="right"
        open={Boolean(isGrnDrawerOpen)}
        onClose={() => toggleGrnDrawer(false)}
        ModalProps={{ keepMounted: false }}
        sx={{ zIndex: 1 }}
        PaperProps={{ sx: { width: isMobile ? '100%' : '80%' } }}
      >
        <GoodsReceivedNotesWrapper toggleGrnDrawer={toggleGrnDrawer} />
      </Drawer>
    </>
  );
}

export default VehicleTrackingDetailPage;
