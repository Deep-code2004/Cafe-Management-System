import React, { useEffect, useState } from 'react';

// ** Reactstrap Imports
import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';
import { handleImageError } from '@utils';
const ImageViewModal = ({ open, handleModal, imageUrl, initials }) => {
    return (
        <Modal isOpen={open} toggle={handleModal} size="lg">
            <ModalHeader toggle={handleModal}>Image Preview</ModalHeader>
            <ModalBody>
                {/* <img src={imageUrl} alt="Image Preview" style={{ width: '100%', height: '500px' }} /> */}
                {imageUrl ? (
                    <img src={imageUrl} alt="Image Preview" style={{ width: '100%', height: '500px' }} onError={handleImageError} />
                ) : (
                    <div className="custom-image-view-modal text-primary">{initials}</div>
                )}
            </ModalBody>
        </Modal>
    );
};

export default ImageViewModal;
