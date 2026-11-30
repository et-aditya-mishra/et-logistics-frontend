import { combineReducers } from 'redux';
import globalError from 'src/redux/Reducers/GlobalErrorReducer';
import authReducer from 'src/redux/Reducers/AuthReducer';

const RootReducer = combineReducers({
  globalError,
  authReducer,
});
export default RootReducer;
