import React, { useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Box from '@mui/material/Box';
import Sidebar from 'src/components/Sidebar';
import config from 'src/config/config';
import { getTenantConfigurations } from 'src/redux/Actions/Tenant';

function Layout() {
  const dispatch = useDispatch();
  const token = localStorage.getItem('token');
  const authReducer = useSelector((state) => state.authReducer);
  const tenantOrganisationId = authReducer?.userData?.organisations?.id;
  const tenantId = authReducer?.userData?.tenant?.id;

  useEffect(() => {
    if (tenantOrganisationId) {
      dispatch(
        getTenantConfigurations(
          tenantId,
          tenantOrganisationId,
          config.app_label_id,
        ),
      );
    }
  }, [dispatch, tenantOrganisationId, tenantId]);

  return (
    <Box sx={{ display: 'flex' }}>
      {token ? (
        <>
          <Sidebar />
          <div className="app-main-content div-flex-column">
            <Outlet />
          </div>
        </>
      ) : (
        <Navigate to="/login" />
      )}
    </Box>
  );
}

export default Layout;
