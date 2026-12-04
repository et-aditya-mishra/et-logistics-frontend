import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { ReactComponent as DropdownIcon } from 'src/images/icons/common/dropdownIcon.svg';
import getColorCode from 'src/utils/GetThemeColor';
import { getAvailableStagesForWorkflowAssignedToUser } from 'src/redux/Actions/VehicleTracking';

export default function WorkflowStageDropdown({
  themeColor,
  dropdownClassName = '',
}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);

  const organisationId = useSelector(
    (state) => state.authReducer.userData.organisations?.id,
  );
  const { vehicleTrackingDetails, assignedStagesForWorkflowAssignedToUser } =
    useSelector((state) => state.vehicleTrackingReducer);

  const workflowId = vehicleTrackingDetails?.workflow?.id;
  const requestedStage = vehicleTrackingDetails?.requestedStage;
  const workflowStages = assignedStagesForWorkflowAssignedToUser || [];

  useEffect(() => {
    if (!organisationId || !workflowId) return;
    dispatch(
      getAvailableStagesForWorkflowAssignedToUser(organisationId, workflowId),
    );
  }, [dispatch, organisationId, workflowId]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  if (!requestedStage?.workflow_stage_name || workflowStages.length === 0) {
    return null;
  }

  const handleWorkflowStageSelect = (workflowStage) => {
    setIsOpen(false);
    // The stage lives in router state; the header and the page re-fetch on it
    navigate(location.pathname, {
      replace: true,
      state: { workflowStageId: workflowStage.id },
    });
  };

  return (
    <div className="position-relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`vehicle-tracking-detail-add-vehcile-data-btn theme-text-${themeColor} theme-border-color-${themeColor} div-align-center`}
      >
        <div className="div-flex-row cg-10 div-align-center">
          <span className="text-sm text-medium-bold">
            {requestedStage.workflow_stage_name}
          </span>
          <DropdownIcon
            className={`icon-size-10 ${isOpen ? 'rotate-icon-180' : ''}`}
            color={getColorCode(themeColor)}
          />
        </div>
      </button>

      {isOpen && (
        <div className={`status-dropdown-container ${dropdownClassName}`}>
          {workflowStages.map((workflowStage) => {
            const isActive =
              String(workflowStage.id) ===
              String(requestedStage.workflow_stage_id);

            return (
              <div
                key={workflowStage.id}
                role="button"
                tabIndex={0}
                className={`status-dropdown-item cg-10 theme-text-color-${themeColor} text-sm-outfit text-medium-bold ${
                  isActive ? 'status-active' : ''
                }`}
                style={
                  isActive ? { '--status-color': getColorCode(themeColor) } : {}
                }
                onClick={() => handleWorkflowStageSelect(workflowStage)}
              >
                <span className="text-sm text-medium-bold">
                  {workflowStage.name}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
