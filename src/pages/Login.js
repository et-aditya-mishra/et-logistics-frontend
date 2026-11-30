import React, { useState } from 'react';
import 'src/style/login.css';
import { Row, Col, Form, Modal } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DesktopWindowsOutlined from '@mui/icons-material/DesktopWindowsOutlined';
import LocationOnOutlined from '@mui/icons-material/LocationOnOutlined';
import InsightsOutlined from '@mui/icons-material/InsightsOutlined';
import Logo from 'src/images/expound-logo-small.png';
import { login } from 'src/redux/Actions/Auth';
import usePageTitle from 'src/utils/SetPageTitle';
import { useMediaQuery } from '@mui/system';
import { Alert } from '@mui/material';

export default function Login() {
  usePageTitle('Login • The ERP Cloud');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isLoading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [showMissingCredentials, setShowMissingCredentials] = useState(null);
  const [showPasswordError, setShowPasswordError] = useState(false);
  const [showSubscriptionError, setShowSubscriptionError] = useState(false);

  const isMobile = useMediaQuery('(max-width:600px)');

  const handleSubmitLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    const data = new FormData(e.currentTarget);
    const userdata = {
      identifier: data.get('identifier'),
      password: data.get('password'),
      product_name: 'logistics',
    };

    if (userdata.identifier !== '' && userdata.password !== '') {
      dispatch(login(userdata))
        .then(() => {
          setLoading(false);
          navigate('/test2/');
        })
        .catch((error) => {
          setLoading(false);
          if (error.message === 'subscription') {
            setShowSubscriptionError(true);
          } else {
            setShowPasswordError(true);
          }
        });
    } else {
      if (userdata.identifier === '' && userdata.password === '') {
        setShowMissingCredentials(1);
      } else if (userdata.identifier === '') {
        setShowMissingCredentials(2);
      } else if (userdata.password === '') {
        setShowMissingCredentials(3);
      }
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  return (
    <>
      <Row className="login-container m-0">
        {!isMobile && (
          <Col className="login-left-section" xxl={7} xl={7} lg={7}>
            <div className="left-content">
              <div className="heading-title login-flex-column">
                <span>Helping Streamline and</span>
                <span> Optimise logistics operations</span>
              </div>
              <div className="heading-body">
                <DesktopWindowsOutlined className="bullet-icon" />
                <span>Real time monitoring</span>
              </div>
              <div className="heading-body">
                <LocationOnOutlined className="bullet-icon" />
                <span>Accurate & Scalable Tracking</span>
              </div>
              <div className="heading-body">
                <InsightsOutlined className="bullet-icon" />
                <span>Enhances Analytics & Efficiency</span>
              </div>
            </div>
          </Col>
        )}

        <Col className="login-right-section" xxl={5} xl={5} lg={5}>
          <div className="right-content login-flex-column login-row-gap-20">
            <img
              src={Logo}
              alt="logo"
              className="logo"
              style={{ width: '80px', height: '50px' }}
            />
            <div className="login-flex-column login-row-gap-5">
              <div className="heading-main">
                <span>Login to your account</span>
              </div>
              <div className="heading-body">
                <span>It&apos;s nice to see you again. Ready to ship?</span>
              </div>
            </div>
            <Form onSubmit={handleSubmitLogin}>
              <Form.Group>
                <input
                  type="text"
                  name="identifier"
                  className="login-form-input"
                  placeholder="Your username or email"
                />
              </Form.Group>
              <Form.Group>
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  className="login-form-input"
                  placeholder="Your password"
                />
                <span
                  role="button"
                  className="show-password-toggle"
                  tabIndex={0}
                  onClick={togglePasswordVisibility}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      togglePasswordVisibility();
                    }
                  }}
                >
                  {showPassword ? 'Hide Password' : 'Show Password'}
                </span>
              </Form.Group>
              <button
                type="submit"
                className="login-button"
                disabled={isLoading}
              >
                {isLoading ? <span className="loader"></span> : 'Log In'}
              </button>
            </Form>
          </div>
        </Col>
      </Row>
      <Modal
        show={Boolean(showMissingCredentials)}
        onHide={() => setShowMissingCredentials(null)}
      >
        <Alert severity="warning">
          {showMissingCredentials === 1
            ? 'Please enter both your username/email and password to continue.'
            : showMissingCredentials === 2
              ? 'Please enter your username/email to continue.'
              : 'Please enter your password to continue.'}
        </Alert>
      </Modal>
      <Modal
        show={showPasswordError}
        onHide={() => setShowPasswordError(false)}
      >
        <Alert severity="error">
          Oops! Something went wrong. Please verify your login details
        </Alert>
      </Modal>
      <Modal
        show={showSubscriptionError}
        onHide={() => setShowSubscriptionError(false)}
      >
        <Alert severity="error">
          Logistics subscription is not enabled for this tenant.
        </Alert>
      </Modal>
    </>
  );
}
