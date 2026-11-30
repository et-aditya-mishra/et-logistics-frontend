import React from 'react';
import { useSelector } from 'react-redux';
import IconButton from '@mui/material/IconButton';
import { useMediaQuery } from '@mui/material';
import AccountPopover from 'src/components/Layout/AccountPopover';
import MobileSidebar from 'src/components/MobileSidebar';
import 'src/style/sidebar.css';

function Navbar() {
  const tenantName = useSelector(
    (state) => state.authReducer?.userData?.tenant?.name,
  );
  const isMobile = useMediaQuery('(max-width:600px)');

  return (
    <div className="div-space-between">
      {isMobile ? (
        <IconButton>
          <MobileSidebar />
        </IconButton>
      ) : (
        <IconButton>
          <div className="left-padding div-flex-row cg-20 div-align-center">
            <span className="text-xxl text-semi-bold text-white">
              {tenantName}
            </span>
          </div>
        </IconButton>
      )}
      <div className="div-flex-row cg-20 div-align-center">
        <hr className="partition" />
        <AccountPopover />
      </div>
    </div>
  );
}

export default Navbar;
