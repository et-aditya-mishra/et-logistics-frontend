import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import {
  getTimelineData,
  getUpcomingWorkflowStageRequest,
  resetTimelineData,
} from 'src/redux/Actions/VehicleTracking';
import getColorCode from 'src/utils/GetThemeColor';
import { ReactComponent as EntryIcon } from 'src/images/icons/common/entry-log.svg';
import { ReactComponent as ExitIcon } from 'src/images/icons/common/exit-log.svg';
import { ReactComponent as ChangeStationIcon } from 'src/images/icons/common/changeStationIcon.svg';
import { Drawer } from '@mui/material';
import UpcomingWorkflowStageRequestDrawer from 'src/components/VehicleTrackingDetails/VehicleTrackingTimeLine/UpcomingWorkflowStageRequestDrawer';
import ConfirmUpcomingWorkflowStageRequest from 'src/components/VehicleTrackingDetails/VehicleTrackingTimeLine/ConfirmUpcomingWorkflowStageRequest';
import { formatUtcTimestamp } from 'src/utils/formatUtils';

export default function VehicleTrackingTimelineDesktop({ workFlowStageId }) {
  const dispatch = useDispatch();
  const authReducer = useSelector((state) => state.authReducer);
  const organisationId = authReducer.userData.organisations?.id;
  const themeColor = authReducer.userData.tenant?.theme;
  const [openDrawer, setOpenDrawer] = useState(false);
  const [drawerStep, setDrawerStep] = useState('step1');
  const { vehicleTrackingNumber } = useParams();

  const vehicleTrackingDataReducer = useSelector(
    (state) => state.vehicleTrackingReducer,
  );
  const { vehicleTrackingDetails, timeline: timelineData } =
    vehicleTrackingDataReducer;

  useEffect(() => {
    dispatch(getTimelineData(vehicleTrackingNumber, organisationId));
  }, [dispatch, vehicleTrackingNumber, organisationId]);

  useEffect(() => {
    if (vehicleTrackingDetails?.hasPendingRequestedWorkflowStage) {
      dispatch(
        getUpcomingWorkflowStageRequest(vehicleTrackingNumber, organisationId),
      );
    }
  }, [
    vehicleTrackingDetails?.hasPendingRequestedWorkflowStage,
    dispatch,
    vehicleTrackingNumber,
    organisationId,
  ]);

  useEffect(
    () => () => {
      dispatch(resetTimelineData());
    },
    [dispatch],
  );

  const hasNextWorkflowStage = !(
    vehicleTrackingDetails?.nextWorkflowStageId === null &&
    vehicleTrackingDetails?.currentWorkflowStageCompleted === true
  );

  const handleCloseDrawer = () => {
    setDrawerStep('step1');
    setOpenDrawer(false);
  };

  // The current marker and the Awaiting Exit / Awaiting Entry pill follow the
  // vehicle's progress, not the requested stage: an entered stage without an
  // exit waits for exit, otherwise the next stage without an entry waits for
  // entry.
  const timelineEntries = timelineData?.timeline ?? [];
  const dropOffs = timelineData?.dropOffs ?? [];
  const formatTime = (value) =>
    formatUtcTimestamp(value, "Do MMM [']YY hh:mm A");
  const lastEnteredIndex = timelineEntries.findLastIndex(
    (item) => item?.logs?.entry_timestamp,
  );
  const isAwaitingExit =
    lastEnteredIndex !== -1 &&
    !timelineEntries[lastEnteredIndex]?.logs?.exit_timestamp;
  const awaitingIndex = isAwaitingExit
    ? lastEnteredIndex
    : timelineEntries.findIndex((item) => !item?.logs?.entry_timestamp);
  // The name of the stage being viewed is underlined, separate from the
  // progress dots
  const viewingIndex = timelineEntries.findLastIndex(
    (item) => item?.workflow_stage_id === Number(workFlowStageId),
  );

  return (
    <div className="timeline-container">
      <div className="d-flex justify-content-between align-items-center timeline-header-v2">
        <div className="text-sm text-medium-bold">
          {vehicleTrackingDetails?.workflowName}
        </div>
        <div className="text-sm text-bold text-end">
          {hasNextWorkflowStage && (
            <div className="text-sm text-bold text-end">
              <ChangeStationIcon
                className="icon-size-lg cursor-pointer"
                onClick={() => setOpenDrawer(true)}
              />
            </div>
          )}
        </div>
      </div>
      <ul
        className="timeline-list-container theme-scrollable-container text-sm"
        style={{ '--timeline-current-color': getColorCode(themeColor) }}
      >
        {timelineData?.timeline?.map((logData, index) => {
          let className = 'timeline-progress text-sm';
          if (logData?.logs === null) {
            className = 'timeline-progress text-sm';
          } else if (
            logData?.logs?.entry_timestamp &&
            logData?.logs?.exit_timestamp &&
            !logData?.skipped
          ) {
            className = 'timeline-progress is-complete';
          } else if (index === awaitingIndex) {
            className = 'timeline-progress is-current';
          } else if (
            (logData?.logs?.entry_timestamp || logData?.logs?.exit_timestamp) &&
            !logData?.skipped
          ) {
            className = 'timeline-progress is-pending';
          } else if (logData?.skipped) {
            className = 'timeline-progress is-skipped';
          }

          const entryTimestamp = formatUtcTimestamp(
            logData?.logs?.entry_timestamp_utc,
            "Do MMM [']YY hh:mm A",
          );
          const exitTimestamp = formatUtcTimestamp(
            logData?.logs?.exit_timestamp_utc,
            "Do MMM [']YY hh:mm A",
          );

          return (
            <li className={className} key={logData?.workflow_stage_id}>
              <div className="time-text-header">
                <div className="div-flex-row cg-10 div-align-center">
                  <div className="div-flex-row time-text-header cg-10">
                    <div>
                      <span
                        className={`text-sm text-medium-bold ${index === viewingIndex ? 'timeline-selected-name' : ''}`}
                      >
                        {logData?.workflow_stage_name}
                      </span>
                    </div>
                    {index === awaitingIndex &&
                      (isAwaitingExit ? (
                        <div className="div-flex-row cg-5 div-align-center status-pill yellow">
                          <span className="text-xs">Awaiting Exit</span>
                        </div>
                      ) : (
                        <div className="div-flex-row cg-5 div-align-center status-pill blue">
                          <span className="text-xs">Awaiting Entry</span>
                        </div>
                      ))}
                  </div>
                  {logData?.skipped && (
                    <div className="status-pill red">
                      <span className="text-xs">Skipped</span>
                    </div>
                  )}
                </div>
                <div className="log-line">
                  {entryTimestamp && (
                    <>
                      <EntryIcon className="icon-size-sm" color="#909090" />
                      <span className="text-sm text-grey left-padding">
                        {entryTimestamp}
                      </span>
                    </>
                  )}
                  <br />
                  {exitTimestamp && (
                    <>
                      <ExitIcon className="icon-size-sm" color="#909090" />
                      <span className="text-sm text-grey left-padding">
                        {exitTimestamp}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </li>
          );
        })}
        {dropOffs.map((dropOff) => (
          <li
            className={`timeline-progress ${dropOff?.delivered ? 'is-complete' : dropOff?.reached ? 'is-current' : ''}`}
            key={dropOff?.vehicle_tracking_drop_off_unique_number}
          >
            <div className="time-text-header">
              <div className="div-flex-row cg-10 div-align-center">
                <span className="text-sm text-medium-bold">
                  Drop: {dropOff?.name}
                </span>
                {dropOff?.delivered && (
                  <div className="status-pill green">
                    <span className="text-xs">Delivered</span>
                  </div>
                )}
                {dropOff?.reached && !dropOff?.delivered && (
                  <div className="status-pill blue">
                    <span className="text-xs">Reached</span>
                  </div>
                )}
              </div>
              <div className="log-line text-sm text-grey">
                <div>Planned: {formatTime(dropOff?.planned_arrival_time)}</div>
                {dropOff?.reached && (
                  <div>Actual: {formatTime(dropOff?.actual_arrival_time)}</div>
                )}
                {dropOff?.delivered && (
                  <div>Delivered: {formatTime(dropOff?.delivered_time)}</div>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <Drawer
        anchor="right"
        open={Boolean(openDrawer)}
        onClose={() => {
          setDrawerStep('step1');
          setOpenDrawer(false);
        }}
        ModalProps={{ keepMounted: false }}
        sx={{ zIndex: 1 }}
        PaperProps={{
          sx: { width: '30%' },
        }}
      >
        {vehicleTrackingDetails?.hasPendingRequestedWorkflowStage ? (
          <ConfirmUpcomingWorkflowStageRequest
            vehicleTrackingDetails={vehicleTrackingDetails}
            workFlowStageId={workFlowStageId}
            onClose={handleCloseDrawer}
            setDrawerStep={setDrawerStep}
          />
        ) : drawerStep === 'step1' ? (
          <UpcomingWorkflowStageRequestDrawer
            vehicleTrackingDetails={vehicleTrackingDetails}
            workFlowStageId={workFlowStageId}
            onClose={handleCloseDrawer}
            setDrawerStep={setDrawerStep}
          />
        ) : (
          <ConfirmUpcomingWorkflowStageRequest
            vehicleTrackingDetails={vehicleTrackingDetails}
            workFlowStageId={workFlowStageId}
            onClose={handleCloseDrawer}
            setDrawerStep={setDrawerStep}
          />
        )}
      </Drawer>
    </div>
  );
}
