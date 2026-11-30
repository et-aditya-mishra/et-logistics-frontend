import { LOGIN, LOGOUT } from 'src/redux/Actions/Type';

const token = localStorage.getItem('token');

const getInitialState = (isToken) => {
  if (isToken) {
    return {
      isLoggedIn: true,
      token,
      userData: JSON.parse(localStorage.getItem('userData')),
      superAdmin: localStorage.getItem('superAdmin') === 'true',
      organisationAdmin: localStorage.getItem('organisationAdmin') === 'true',
      normalUser: localStorage.getItem('normalUser') === 'true',
      userType: localStorage.getItem('userType'),
      userRole: localStorage.getItem('userRole'),
    };
  }
  return {
    isLoggedIn: false,
    token: null,
    userData: null,
    superAdmin: false,
    organisationAdmin: false,
    normalUser: false,
    userType: null,
    userRole: null,
  };
};
const initialState = getInitialState(token);

const authReducer = (state = initialState, action = {}) => {
  const { type, payload } = action;
  switch (type) {
    case LOGIN:
      return {
        ...state,
        isLoggedIn: true,
        token: payload.token,
        userData: payload.userdata,
        superAdmin: payload.superAdmin,
        organisationAdmin: payload.organisationAdmin,
        normalUser: payload.normalUser,
        userType: payload.userType,
        userRole: payload.userRole,
      };
    case LOGOUT:
      return getInitialState(null);
    default:
      return state;
  }
};

export default authReducer;
