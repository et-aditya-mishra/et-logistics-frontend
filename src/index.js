import React from 'react';
import ReactDOM from 'react-dom/client';
import 'src/index.css';
import App from 'src/App';
import store from 'src/redux/store';
import { Provider } from 'react-redux';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'src/style/global.css';
import 'src/style/font.css';
import 'src/style/theme.scss';
import { FontSizeProvider } from 'src/components/FontSizeContext';
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <div className="main">
    <Provider store={store}>
      <FontSizeProvider>
        <App />
      </FontSizeProvider>
    </Provider>
  </div>,
);
