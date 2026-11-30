import React from 'react';
import { ReactComponent as VehicleTrackingListActiveIcon } from 'src/images/icons/sidebar/VehicleTrackingListActiveIcon.svg';
import { ReactComponent as VehicleTrackingListIcon } from 'src/images/icons/sidebar/VehicleTrackingListIcon.svg';

const SidebarData = [
  {
    id: 1,
    name: 'Vehicle Tracking List',
    url: 'vehicle-tracking-list/',
    inactiveIcon: <VehicleTrackingListIcon className="icon-size-xxl" />,
    activeIcon: <VehicleTrackingListActiveIcon className="icon-size-xxl" />,
  },
];

export default SidebarData;
