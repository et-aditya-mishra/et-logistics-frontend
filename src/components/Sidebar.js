import React from 'react';
import List from '@mui/material/List';
import Tooltip from '@mui/material/Tooltip';
import { styled } from '@mui/system';
import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { AppBar } from 'src/components/Layout/NavbarStyles';
import SidebarData from 'src/components/SidebarData';
import {
  Drawer,
  StyledListItemButton,
  StyledListItemIcon,
  StyledTypography,
} from 'src/components/Layout/SidebarStyles';
import 'src/style/sidebar.css';
import Navbar from 'src/components/Navbar';
import { CustomToolTip } from 'src/utils/CustomToolTip';

const OverlappingDrawer = styled(Drawer)(() => ({
  zIndex: 100,
}));

const OverlappingAppBar = styled(AppBar)(() => ({
  zIndex: 200,
}));

function Sidebar() {
  const themeColor = useSelector(
    (state) => state.authReducer?.userData?.tenant?.theme,
  );

  return (
    <>
      <div className={`theme-background-${themeColor}`}>
        <OverlappingAppBar position="fixed">
          <Navbar />
        </OverlappingAppBar>
      </div>

      <OverlappingDrawer variant="permanent">
        <div className="div-flex-row h-100">
          <div className="div-flex-column div-space-between main-sidebar-width">
            <List className="listStyle">
              {SidebarData.map((item) => (
                <div key={item.id}>
                  <Tooltip placement="left">
                    <div
                      className={`sidebar-selection-button theme-sidebar-selection-button-${themeColor}`}
                    >
                      <NavLink
                        to={item.url}
                        className={({ isActive: routeActive }) =>
                          routeActive ? 'active' : 'unactive'
                        }
                      >
                        {({ isActive: routeActive }) => (
                          <StyledListItemButton className="sidebar-button sidebar-icon">
                            <CustomToolTip
                              title={item.name}
                              offset={11}
                              placement="right"
                            >
                              <StyledListItemIcon>
                                {routeActive
                                  ? item.activeIcon
                                  : item.inactiveIcon}
                              </StyledListItemIcon>
                            </CustomToolTip>
                            <StyledTypography>{item.name}</StyledTypography>
                          </StyledListItemButton>
                        )}
                      </NavLink>
                    </div>
                  </Tooltip>
                </div>
              ))}
            </List>
          </div>
        </div>
      </OverlappingDrawer>
    </>
  );
}

export default Sidebar;
