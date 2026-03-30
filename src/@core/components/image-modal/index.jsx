import React from 'react';
import pdfImage from '../../../assets/images/pdf.svg';

// ** Reactstrap Imports
import { Modal, ModalHeader, ModalBody } from 'reactstrap';
import { handleImageError } from '@utils';

const ImageModal = ({ open, handleModal, selectedImage }) => {
    return (
        <Modal isOpen={open} className="modal-dialog-centered" toggle={handleModal} size="md">
            <ModalHeader toggle={handleModal}>Image Preview</ModalHeader>
            <ModalBody>
                <div className="d-flex justify-content-center" style={{ paddingBottom: '8px' }}>
                    <img
                        src={selectedImage?.imageUrl?.split('.')?.pop() == 'pdf' ? pdfImage : selectedImage?.imageUrl}
                        alt="Image Preview"
                        width={256}
                        height={256}
                        onError={handleImageError}
                    />
                </div>
                {/* <div className="text-start d-flex flex-column image-details image-modal-details">
                    <div className="image-details-inner d-flex align-items-start">
                        <span className="image-detail-heading fw-bolder">File Name: </span>
                        <span className="image-detail-content">{selectedImage?.imageName || '-'}</span>
                    </div>
                    <div className="image-details-inner d-flex align-items-start">
                        <span className="image-detail-heading fw-bolder">Dimensions: </span>
                        <span className="image-detail-content">256 x 256 px</span>
                    </div>
                    <div className="image-details-inner d-flex align-items-start">
                        <span className="image-detail-heading fw-bolder">Image URL: </span>
                        <a
                            href={selectedImage?.imageUrl || '#'}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ color: '#007bff', textDecoration: 'none' }}
                            className="image-detail-content"
                        >
                            {selectedImage?.imageUrl || '-'}
                        </a>
                    </div>
                </div> */}
            </ModalBody>
        </Modal>
    );
};

export default ImageModal;
