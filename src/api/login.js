import axios from 'axios';
import config from 'src/config/config';

export async function LoginApi(userData) {
  return axios
    .post(`${config.test_url}api/core/login/`, userData)
    .then((res) => {
      const response = res.data;
      if (response) {
        localStorage.setItem('userData', JSON.stringify(response.user_details));
        localStorage.setItem('token', response.token);
        localStorage.setItem('superAdmin', response.super_admin);
        localStorage.setItem('organisationAdmin', response.organisation_admin);
        localStorage.setItem('normalUser', response.normal_user);
        localStorage.setItem('userType', response.user_type);
        localStorage.setItem('userRole', response.user_role);
      }
      return Promise.resolve(response);
    })
    .catch((error) => {
      if (error.response && error.response.status === 401) {
        // incorrect credentials
        return Promise.reject(new Error('credentials'));
      }
      if (error.response && error.response.status === 400) {
        // tenant is not subscribed to the product
        return Promise.reject(new Error('subscription'));
      }
      return Promise.reject(error);
    });
}

export async function LogoutApi() {
  localStorage.removeItem('userData');
  localStorage.removeItem('token');
  localStorage.removeItem('superAdmin');
  localStorage.removeItem('organisationAdmin');
  localStorage.removeItem('normalUser');
  localStorage.removeItem('userType');
  localStorage.removeItem('userRole');
  return true;
}
