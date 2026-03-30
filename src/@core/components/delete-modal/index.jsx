import { useState } from 'react';

// ** Third Party Components
import { X } from 'react-feather';

// ** Reactstrap Imports
import { Modal, Button, ModalHeader, ModalBody, ModalFooter, Spinner } from 'reactstrap';

const DeleteModal = ({ open, handleModal, deleteFunction, title, itemId }) => {
    const [loading, setLoading] = useState(false); // Single loading state
    // ** Custom close btn
    const CloseBtn = (
        <X
            className={`btn-close ${loading ? 'cursor-not-allowed loader-disabled-btn' : 'cursor-pointer'}`}
            size={15}
            onClick={!loading ? handleModal : null}
        />
    );
    // const CloseBtn = !loading ? (
    //     <X className="cursor-pointer btn-close " size={15} onClick={handleModal} />
    // ) : (
    //     <X className="cursor-not-allowed btn-close" size={15} style={{ pointerEvents: 'none', opacity: 1 }} />
    // );

    const handleDelete = async (e) => {
        e.preventDefault();
        setLoading(true);
        console.log('helloo');

        deleteFunction(itemId)
            .then(() => {
                handleModal();
                setLoading(false);
            })
            .catch((error) => {
                setLoading(false);
            });
    };

    return (
        <Modal isOpen={open} className="modal-dialog-centered modal-sm">
            <ModalHeader className="mb-1" toggle={handleModal} close={CloseBtn} tag="div">
                <h5 className="modal-title">{title ? title : 'Delete Record'}</h5>
            </ModalHeader>
            <ModalBody className="flex-grow-1">
                <p>Are you sure? </p>
                <p>Once deleted, data cannot be recovered.</p>
            </ModalBody>
            <ModalFooter>
                <Button className="me-1" disabled={loading} color="primary" onClick={handleDelete}>
                    {loading && <Spinner color="light" size="sm" />}
                    <span className={loading ? 'ms-50' : ''}>Confirm</span>
                </Button>

                <Button color="secondary" onClick={handleModal} outline disabled={loading}>
                    Cancel
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default DeleteModal;
