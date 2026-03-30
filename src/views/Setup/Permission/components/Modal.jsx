import { useEffect, useState } from 'react';

// ** Third Party Components
import { X } from 'react-feather';

// ** Reactstrap Imports
import {
    Modal,
    Input,
    Button,
    ModalHeader,
    ModalBody,
    Form,
    FormFeedback,
    Row,
    Col,
    Spinner,
} from 'reactstrap';
import { Icon } from '@iconify/react/dist/iconify.js';

// ** Third Party Components
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

// ** Axios Api
import { createPermission, getPermission, updatePermission } from '../store';
import { useDispatch } from 'react-redux';

const PermissionModal = ({ open, handleModal, data, getAllPermission }) => {
    console.log(data);

    // dispatch object
    const dispatch = useDispatch();

    // stated
    const [loading, setLoading] = useState(false);

    // Custom close btn
    const CloseBtn = (
        <X
            style={{ height: '1.5rem', width: '1.5rem', backgroundColor: 'transparent' }}
            className={`btn-close ${loading ? 'cursor-not-allowed loader-disabled-btn' : 'cursor-pointer'}`}
            size={15}
            onClick={!loading ? handleModal : null}
        />
    );

    // Yup validations
    const validationScheme = yup.object().shape({
        name: yup.string().required('Permission Name is required.'),
    });

    // Hook Form
    const {
        register,
        reset,
        handleSubmit,
        formState: { errors }
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme),
        defaultValues: data
    });

    const onSubmit = async (formData) => {
        setLoading(true);
        const submitData = {
            name: formData.name,
        };

        data?.id
            ? await dispatch(updatePermission({ id: data?.id, data: submitData }))
                  .unwrap()
                  .then(() => {
                      handleModal();
                      setLoading(false);
                  })
                  .catch(() => {
                      setLoading(false);
                  })
            : await dispatch(createPermission(submitData))
                  .unwrap()
                  .then(() => {
                      dispatch(getPermission());
                      handleModal();
                      setLoading(false);
                  })
                  .catch(() => {
                      setLoading(false);
                  });
    };

    // register form fields
    const { ref: refName, ...restName } = register('name');

    useEffect(() => {
        reset({ name: data?.name, ...data });
    }, [data, reset]);

    return (
        <Modal isOpen={open} className="sidebar-md" modalClassName="modal-slide-in" contentClassName="pt-0" backdrop={true}>
            <ModalHeader className="mb-1" toggle={handleModal} close={CloseBtn} tag="div">
                <h5 className="modal-title header-label">
                    <Icon icon="ic:baseline-security" className="icon-color" width={22} height={22} />
                    &nbsp;
                    {data?.id ? 'Edit Permission' : 'Add Permission'}
                </h5>
            </ModalHeader>
            <ModalBody className="flex-grow-1">
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Row>
                        <Col md="12" sm="12" className="mb-1">
                            Permission Name<span className="label-css">*</span>
                            <Input
                                autoComplete="off"
                                id="name"
                                name="name"
                                type="text"
                                placeholder="e.g. Manage All Users with role"
                                invalid={errors.name && true}
                                {...restName}
                                innerRef={refName}
                            />
                            {errors && errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
                        </Col>
                    </Row>
                    <div className="d-flex mt-2">
                        <Button className="me-1" disabled={loading} color="primary" type="submit">
                            {loading ? (
                                <>
                                    <Spinner color="white" size="sm" />
                                    <span className="ms-50">Submitting</span>
                                </>
                            ) : (
                                'Submit'
                            )}
                        </Button>

                        {!loading && (
                            <>
                                <Button
                                    className="me-1"
                                    outline
                                    color="secondary"
                                    onClick={() => {
                                        reset();
                                    }}
                                >
                                    Reset
                                </Button>
                            </>
                        )}
                        <Button className="me-1" color="secondary" onClick={handleModal} disabled={loading} outline>
                            Cancel
                        </Button>
                    </div>
                </Form>
            </ModalBody>
        </Modal>
    );
};

export default PermissionModal;
