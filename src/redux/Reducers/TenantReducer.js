import {
  GET_PROFILES,
  GET_TENANT_CONFIGURATIONS,
} from 'src/redux/Actions/Type';

const initialState = {
  profileList: [],
  tenantConfigurations: null,
};

const tenantReducer = (state = initialState, action = {}) => {
  const { type, payload } = action;
  switch (type) {
    case GET_PROFILES:
      return {
        ...state,
        profileList: payload,
      };
    case GET_TENANT_CONFIGURATIONS:
      return {
        ...state,
        tenantConfigurations: payload,
      };
    default:
      return state;
  }
};

export default tenantReducer;
