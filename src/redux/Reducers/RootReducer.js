import { combineReducers } from 'redux';
import globalError from 'src/redux/Reducers/GlobalErrorReducer';
import authReducer from 'src/redux/Reducers/AuthReducer';
import breadcrumbReducer from 'src/redux/Reducers/BreadcrumbReducer';
import tenantReducer from 'src/redux/Reducers/TenantReducer';
import vehicleTrackingReducer from 'src/redux/Reducers/VehicleTrackingReducer';

const RootReducer = combineReducers({
  globalError,
  authReducer,
  breadcrumbReducer,
  tenantReducer,
  vehicleTrackingReducer,
});
export default RootReducer;
