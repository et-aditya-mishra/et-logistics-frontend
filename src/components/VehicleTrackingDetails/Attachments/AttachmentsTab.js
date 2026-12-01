import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Modal } from 'react-bootstrap';
import { useMediaQuery } from '@mui/material';
import { ReactComponent as Close } from 'src/images/icons/common/close.svg';
import getColorCode from 'src/utils/GetThemeColor';
import { getVehicleTrackingAttachments } from 'src/redux/Actions/VehicleTracking';
import 'src/style/vehicleTrackingDocumentTab.css';
import 'src/style/vehicleTrackingAttachments.css';

const IMAGE_EXTENSIONS = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'];
const BYTES_IN_ONE_KB = 1024;
const BYTES_IN_ONE_MB = 1024 * 1024;

const getAttachmentExtension = (fileName) =>
  fileName?.split('.').pop()?.toLowerCase() || '';

const formatFileSize = (fileSize) => {
  if (fileSize == null) return '-/-';
  if (fileSize < BYTES_IN_ONE_KB) return `${fileSize} B`;
  if (fileSize < BYTES_IN_ONE_MB) {
    return `${Number((fileSize / BYTES_IN_ONE_KB).toFixed(2))} KB`;
  }

  return `${Number((fileSize / BYTES_IN_ONE_MB).toFixed(2))} MB`;
};

function AttachmentPreviewThumb({ attachment, onClick }) {
  const attachmentExtension = getAttachmentExtension(attachment.fileName);
  const isImage = IMAGE_EXTENSIONS.includes(attachmentExtension);
  const [hasPreviewError, setHasPreviewError] = useState(false);

  useEffect(() => {
    setHasPreviewError(false);
  }, [attachment.previewUrl]);

  return (
    <button
      type="button"
      className={`attachment-list-thumb cursor-pointer ${
        !isImage || hasPreviewError || !attachment.previewUrl
          ? 'attachment-list-thumb--fallback'
          : ''
      }`}
      onClick={onClick}
      aria-label={`Preview ${attachment.fileName}`}
    >
      {isImage && attachment.previewUrl && !hasPreviewError ? (
        <img
          src={attachment.previewUrl}
          alt={attachment.fileName}
          onError={() => setHasPreviewError(true)}
        />
      ) : (
        <span className="attachment-list-thumb-ext">
          .{attachmentExtension}
        </span>
      )}
    </button>
  );
}

function AttachmentPreviewModal({ attachment, themeColor, onClose }) {
  if (!attachment) return null;

  const attachmentExtension = getAttachmentExtension(attachment.fileName);
  const isImage = IMAGE_EXTENSIONS.includes(attachmentExtension);
  const isPdf = attachmentExtension === 'pdf';

  return (
    <Modal
      show={!!attachment}
      centered
      onHide={onClose}
      size="lg"
      backdrop="static"
    >
      <div className="div-flex-column rg-10 attachment-preview-modal-content">
        <div className="div-flex-row div-space-between horizontal-padding-10 vertical-padding-10 border-bottom">
          <span className={`text-color-${themeColor} text-sm`}>
            {attachment.fileName}
          </span>
          <button
            type="button"
            className="icon-btn-none"
            aria-label="Close preview"
            onClick={onClose}
          >
            <Close className="icon-size-sm" color={getColorCode(themeColor)} />
          </button>
        </div>

        <div
          className={`attachment-preview-body ${isPdf ? 'attachment-preview-body--pdf' : isImage ? 'attachment-preview-body--image' : 'attachment-preview-body--other'}`}
        >
          {isImage && (
            <img
              src={attachment.previewUrl}
              alt={attachment.fileName}
              className="attachment-preview-img"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          )}

          {isPdf && (
            <iframe
              src={attachment.previewUrl}
              title={`Preview of ${attachment.fileName}`}
              className="attachment-preview-pdf"
            />
          )}

          {!isImage && !isPdf && (
            <div className="div-flex-column div-align-center rg-10">
              <span className="attachment-list-thumb-ext attachment-preview-ext-label">
                .{attachmentExtension}
              </span>
              <span className="text-sm text-grey">
                Preview not available for this file type.
              </span>
              <a
                href={attachment.previewUrl}
                download={attachment.fileName}
                className={`common-btn theme-background-${themeColor}`}
              >
                Download File
              </a>
            </div>
          )}
        </div>
      </div>
    </Modal>
  );
}

export default function AttachmentsTab() {
  const dispatch = useDispatch();
  const { vehicleTrackingNumber } = useParams();
  const isMobile = useMediaQuery('(max-width:767px)');
  const authReducer = useSelector((state) => state.authReducer);
  const themeColor = authReducer?.userData?.tenant?.theme;
  const tenantOrganisationId = authReducer?.userData?.organisations?.id;
  const { vehicleTrackingAttachments } = useSelector(
    (state) => state.vehicleTrackingReducer,
  );

  // Group attachments by the file type returned by the API.
  const attachmentsGroupedByFileType = (
    vehicleTrackingAttachments?.attachments || []
  )
    .map((attachment) => ({
      id: attachment.attachment_id,
      fileName: attachment.filename,
      previewUrl: attachment.attachment_url,
      fileType: attachment.file_type,
      fileTypeDisplay: attachment.file_type_display,
      fileSize: attachment.file_size,
      workflowStage: attachment.workflow_stage,
    }))
    .reduce((groups, attachment) => {
      const group = groups.find(
        (item) => item.fileType === attachment.fileType,
      );

      if (group) {
        group.attachments.push(attachment);
      } else {
        groups.push({
          fileType: attachment.fileType,
          label: attachment.fileTypeDisplay,
          attachments: [attachment],
        });
      }

      return groups;
    }, []);

  const [attachmentSelectedForPreview, setAttachmentSelectedForPreview] =
    useState(null);

  useEffect(() => {
    if (!tenantOrganisationId || !vehicleTrackingNumber) return;

    dispatch(
      getVehicleTrackingAttachments(
        tenantOrganisationId,
        vehicleTrackingNumber,
      ),
    );
  }, [dispatch, tenantOrganisationId, vehicleTrackingNumber]);

  return (
    <>
      <AttachmentPreviewModal
        attachment={attachmentSelectedForPreview}
        themeColor={themeColor}
        onClose={() => setAttachmentSelectedForPreview(null)}
      />
      <div className="document-flow-tab div-flex-column">
        {attachmentsGroupedByFileType.map((attachmentGroup) => (
          <div key={attachmentGroup.fileType}>
            <div className="border-top border-bottom vertical-padding-5 horizontal-padding-10">
              <div className="text-md-outfit text-medium-bold">
                {attachmentGroup.label}
              </div>
            </div>
            <div
              className={`div-flex-column rg-10 horizontal-padding-10 ${
                isMobile ? 'vertical-padding-10' : 'vertical-padding-20'
              }`}
            >
              <div
                className={`br-top-4 theme-scrollable-container-${themeColor}`}
              >
                <table className="order-breakdown-table pod-attachments-table">
                  <thead>
                    <tr className="order-breakdown-table-header text-sm-outfit secondary-text-grey">
                      <th className="table-head-40 text-nowrap">Preview</th>
                      <th className="table-head-120 text-nowrap">Name</th>
                      <th className="table-head-120 text-nowrap">Station</th>
                      <th className="table-head-120 text-nowrap">Size</th>
                      <th className="table-head-120 text-nowrap">Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {attachmentGroup.attachments.map((attachment) => (
                      <tr
                        key={attachment.id}
                        className="order-breakdown-row text-sm-outfit text-medium-bold align-middle"
                      >
                        <td>
                          <AttachmentPreviewThumb
                            attachment={attachment}
                            onClick={() =>
                              setAttachmentSelectedForPreview(attachment)
                            }
                          />
                        </td>
                        <td>
                          <a
                            href={attachment.previewUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="attachment-list-name text-sm"
                          >
                            {attachment.fileName}
                          </a>
                        </td>
                        <td className="table-head-120">
                          {attachment.workflowStage?.name ?? '-/-'}
                        </td>
                        <td className="table-head-120">
                          {formatFileSize(attachment.fileSize)}
                        </td>
                        <td className="table-head-120">
                          {getAttachmentExtension(attachment.fileName) || '-/-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
