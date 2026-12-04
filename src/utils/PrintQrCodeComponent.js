import React from 'react';
import { createRoot } from 'react-dom/client';
import { QRCodeSVG } from 'qrcode.react';

export function PrintQrCodeComponent(qrData) {
  const width = '90mm';
  const height = '100mm';

  const iframe = document.createElement('iframe');
  document.body.appendChild(iframe);
  iframe.style.position = 'absolute';
  iframe.style.width = '0px';
  iframe.style.height = '0px';
  iframe.style.border = 'none';

  const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
  const html = iframeDoc.createElement('html');
  const head = iframeDoc.createElement('head');
  const style = iframeDoc.createElement('style');
  const body = iframeDoc.createElement('body');
  const printContent = iframeDoc.createElement('div');

  style.textContent = `
    @page {
      size: ${width} ${height};
      margin: 0;
    }
    html, body {
      margin: 0;
      padding: 0;
    }
    .qr-sticker {
      display: flex;
      flex-direction: column;
      align-items: center;
      row-gap: 8px;
      box-sizing: border-box;
      margin: 3mm;
      border: 1px dotted #9e9e9e;
      border-radius: 4px;
      padding: 6px;
      font-family: 'Outfit', sans-serif;
      font-size: 14px;
    }
    .qr-organisation {
      display: flex;
      align-items: center;
      column-gap: 5px;
      font-weight: 600;
    }
    .qr-details {
      display: flex;
      column-gap: 10px;
    }
  `;

  head.appendChild(style);
  body.appendChild(printContent);
  html.appendChild(head);
  html.appendChild(body);

  iframeDoc.open();
  iframeDoc.appendChild(html);
  iframeDoc.close();

  createRoot(printContent).render(
    <div className="qr-sticker">
      <QRCodeSVG
        size={240}
        value={JSON.stringify({
          vehicleTrackingUniqueNumber: qrData.vehicleTrackingNumber,
        })}
      />
      <div className="qr-organisation">
        <img src={qrData.logoImageUrl} alt="" height="24px" width="24px" />
        <span>{qrData.organisationName}</span>
      </div>
      <div className="qr-details">
        <span>{qrData.vehicleTrackingCode}</span>
        <span>{qrData.vehicleNumber}</span>
      </div>
    </div>,
  );

  setTimeout(() => {
    iframe.contentWindow.focus();
    iframe.contentWindow.print();
    document.body.removeChild(iframe);
  }, 500);
}
