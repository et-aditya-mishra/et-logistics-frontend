import { GET_TENANT_CONFIGURATIONS } from 'src/redux/Actions/Type';

const initialState = {
  tenantConfigurations: null,
};

const tenantReducer = (state = initialState, action = {}) => {
  const { type, payload } = action;
  switch (type) {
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
