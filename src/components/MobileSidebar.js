import React from 'react';
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import List from '@mui/material/List';
import ListItemText from '@mui/material/ListItemText';
import MenuIcon from '@mui/icons-material/Menu';
import { useSelector } from 'react-redux';
import { NavLink } from 'react-router-dom';
import SidebarData from 'src/components/SidebarData';
import logo from 'src/images/expound-logo-small.png';
import {
  DrawerHeader,
  StyledListItemButtonMobile,
  StyledListItemIconMobile,
  StyledListItem,
} from 'src/components/Layout/SidebarStyles';

function MobileSidebar() {
  const [openSidebar, setOpenSidebar] = React.useState(false);
  const tenantName = useSelector(
    (state) => state.authReducer?.userData?.tenant?.name,
  );

  const toggleMobileSidebar = (open) => () => {
    setOpenSidebar(open);
  };

  return (
    <div className="div-flex-row cg-10 div-align-center">
      <MenuIcon onClick={toggleMobileSidebar(true)} className="text-white" />
      <span className="text-xxl text-semi-bold text-white">{tenantName}</span>
      <Drawer
        anchor="left"
        open={Boolean(openSidebar)}
        onClose={toggleMobileSidebar(false)}
        id="drawerMobileView"
      >
        <Box
          onClick={toggleMobileSidebar(false)}
          onKeyDown={toggleMobileSidebar(false)}
        >
          <DrawerHeader className="sidebar-header">
            <img src={logo} height={30} width={30} alt="expound-logo" />
          </DrawerHeader>
          <List>
            {SidebarData.map((item) => (
              <StyledListItem key={item.id} disablePadding>
                <NavLink to={item.url} className="navlink-button">
                  <StyledListItemButtonMobile>
                    <StyledListItemIconMobile>
                      {item.inactiveIcon}
                    </StyledListItemIconMobile>
                    <ListItemText primary={item.name} />
                  </StyledListItemButtonMobile>
                </NavLink>
              </StyledListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </div>
  );
}

export default MobileSidebar;
