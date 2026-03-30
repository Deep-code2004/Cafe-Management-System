import { useEffect, useState } from 'react';

// ** Third Party Components
import { X } from 'react-feather';

// ** Reactstrap Imports
import {
    Modal,
    Input,
    Label,
    Button,
    ModalHeader,
    ModalBody,
    Form,
    FormFeedback,
    Row,
    Col,
    Spinner,
    Card,
    CardBody,
    ModalFooter
} from 'reactstrap';
import { Icon } from '@iconify/react/dist/iconify.js';
// ** Third Party Components
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

// ** Axios Api
// import { createRole, getRole, getRoleOptions, updateRole } from '../store';
import { useDispatch } from 'react-redux';

const WorkflowModal = ({ open, handleModal, isOption, data, setRoleId }) => {
    // dispatch object
    const dispatch = useDispatch();

    // stated

    const [loading, setLoading] = useState(false);

    // const stageLength = data.stages.map((stage) => stage.id);

    const formatDate = (isoDate) => {
        const date = new Date(isoDate);

        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        return `${day}-${month}-${year}`;
    };

    // Custom close btn
    const CloseBtn = (
        <X
            style={{ height: '1.5rem', marginBottom: '1.5rem', width: '1.5rem', backgroundColor: 'transparent' }}
            className={`btn-close ${loading ? 'cursor-not-allowed loader-disabled-btn' : 'cursor-pointer'}`}
            size={15}
            onClick={!loading ? handleModal : null}
        />
    );
    // const CloseBtn = (
    //     <X
    //         className={`${loading ? 'cursor-not-allowed' : 'cursor-pointer'}`}
    //         size={15}
    //         onClick={!loading ? handleModal : null}
    //         style={loading ? { pointerEvents: 'none', opacity: 1 } : {}}
    //     />
    // );

    // Yup validations
    const validationScheme = yup.object().shape({
        name: yup.string().required('Role Name is required.')
        // description: yup.string().max(250, 'Max length 250').required('Description is required.')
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

        const groupData = {
            name: formData.name,
            description: formData.description
        };
        data?.id
            ? await dispatch(updateRole({ id: data?.id, data: groupData }))
                  .unwrap()
                  .then((res) => {
                      dispatch(getRole());
                      handleModal();
                      setLoading(false); // Stop loading once submission is done
                  })
                  .catch((err) => {
                      setLoading(false);
                  })
            : await dispatch(createRole(groupData))
                  .unwrap()
                  .then((res) => {
                      dispatch(isOption ? getRoleOptions({ search: '', skip: 0, take: 10 }) : getRole());
                      handleModal();
                      setLoading(false);
                      setRoleId(res.id);
                  })
                  .catch((err) => {
                      setLoading(false);
                  });
    };

    // register form fields
    const { ref: refName, ...restName } = register('name');
    const { ref: refDescription, ...restDescription } = register('description');
    if (open) {
        data = data = {
            id: data.id,
            name: data.name,
            createdBy: data.createdBy,
            createdAt: data.createdAt,
            stages: data.stages
        };
            return (
            <Modal
                isOpen={open}
                className="sidebar-md "
                modalClassName="modal-slide-in"
                contentClassName="pt-0"
                style={{ position: 'fixed', width: '500px' }}
            >
                <ModalHeader className="mb-1 modal-header-custom" toggle={handleModal} close={CloseBtn} tag="div">
                    <h5 className="modal-title-custom header-label">
                        {/* <Icon icon="material-symbols:settings-account-box-outline" className="icon-color" width={22} height={22} /> */}
                        <i className="bi bi-diagram-3 modal-workflow-icon"></i>
                        &nbsp;
                        {data?.id ? 'View Workflow' : 'Add Role'}
                    </h5>
                </ModalHeader>
                <ModalBody className="modal-body-custom">
                    <Row>
                        <Col md="12" sm="12" className="mb-1">
                            <span>
                                <b>Workflow Name</b> : {data.name}
                            </span>
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <span>
                                <b>Stages</b> : {data.stages.length}
                            </span>
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <span>
                                <b>Created by</b> : {data.createdBy}{' '}
                            </span>
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <span>
                                <b>Created at</b> : {formatDate(data.createdAt)}
                            </span>
                        </Col>
                    </Row>
                </ModalBody>
                <ModalFooter className="modal-footer-custom">
                    {/* <div className='container' style={{display:"flex",flexDirection: "column",overflow:"auto"}}>
                        {data?.stages.map((stage) => (
                            <>
                                <Card>
                                    <CardBody>{stage.name}</CardBody>
                                </Card>
                                <Card>
                                    <CardBody>{stage.name}</CardBody>
                                </Card>
                                <Card>
                                    <CardBody>{stage.name}</CardBody>
                                </Card>
                            </>
                        ))}
                    </div> */}
                    <Col md="12" sm="12" className="mb-1">
                        <b className="stages-heading">Stages</b>
                    </Col>

                    <div className="stages-scroll-container">
                        {data?.stages.map((stage, index) => (
                            <div key={index}>
                                <Card className="stage-card-view">
                                    <CardBody>{stage.name}</CardBody>
                                </Card>
                            </div>
                        ))}
                    </div>
                </ModalFooter>
            </Modal>
        );
    }
};

export default WorkflowModal;
