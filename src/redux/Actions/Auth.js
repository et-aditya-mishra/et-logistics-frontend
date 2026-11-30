import { LoginApi, LogoutApi } from 'src/api/login';
import { LOGIN, LOGOUT } from 'src/redux/Actions/Type';

export const login = (isUserdata) => (dispatch) =>
  LoginApi(isUserdata).then((data) => {
    const {
      token,
      user_details: userdata,
      super_admin: superAdmin,
      organisation_admin: organisationAdmin,
      normal_user: normalUser,
      user_type: userType,
      user_role: userRole,
    } = data;
    dispatch({
      type: LOGIN,
      payload: {
        userdata,
        token,
        superAdmin,
        organisationAdmin,
        normalUser,
        userType,
        userRole,
      },
    });
    return Promise.resolve(data);
  });

export const logout = () => (dispatch) => {
  LogoutApi().then(() => {
    dispatch({
      type: LOGOUT,
    });
  });
};
