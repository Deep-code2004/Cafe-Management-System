// ** React Imports
import { useEffect, useState } from 'react';

// ** Reactstrap Imports
import {
    Modal,
    Input,
    Label,
    Button,
    ModalHeader,
    ModalBody,
    Form,
    FormGroup,
    FormFeedback,
    Row,
    Col,
    ModalFooter,
    Spinner
} from 'reactstrap';

// ** Third Party Components
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import _ from 'lodash';
import { X } from 'react-feather';

import InputPasswordToggle from '@components/input-password-toggle';

import { updateUserPassword } from '../store/index';
import { useDispatch } from 'react-redux';
import { CheckCircle, Circle } from 'react-feather';

const PasswordModal = ({ open, handleModal, PasswordData }) => {
    const [loading, setLoading] = useState(false);
    const [isLengthValid, setIsLengthValid] = useState(false);
    const [hasLowercase, setHasLowercase] = useState(false);
    const [hasNumberAndSymbol, setHasNumberAndSymbol] = useState(false);
    const validatePassword = (password) => {
        setIsLengthValid(password?.length >= 8);
        setHasLowercase(/[a-z]/.test(password));
        setHasNumberAndSymbol(/(?=.*[0-9])(?=.*[!@#$%^&*])/.test(password));
    };
    const CloseBtn = (
        <X
            className={`btn-close ${loading ? 'cursor-not-allowed loader-disabled-btn' : 'cursor-pointer'}`}
            size={15}
            onClick={!loading ? handleModal : null}
        />
    );

    // const CloseBtn = (
    //     <X
    //         className={`btn-close ${loading ? 'cursor-not-allowed' : 'cursor-pointer'}`}
    //         size={15}
    //         onClick={!loading ? handleModal : null}
    //         style={loading ? { pointerEvents: 'none', opacity: 1 } : {}}
    //     />
    // );
    const validationScheme = yup.object().shape({
        newPassword: yup.string().min(8, 'New Password must be at least 8 characters').required('New Password is required.'),
        confirmPassword: yup
            .string()
            .required('Confirm Password is required.')
            .oneOf([yup.ref('newPassword'), null], 'New Password and Confirm Password must match')
            .min(8, 'Password must be at least 8 characters')
    });

    const dispatch = useDispatch();
    // ** Hook Form
    const {
        register,
        reset,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme),
        defaultValues: PasswordData
    });

    // ** Submit Function
    const onSubmit = async (formData) => {
        const groupData = {
            newPassword: formData.newPassword,
            confirmPassword: formData.confirmPassword,
            sendEmail: formData.sendEmail,
            isPasswordChangeRequired: formData.isPasswordChangeRequired
        };

        setLoading(true);
        await dispatch(updateUserPassword({ id: PasswordData, data: groupData }))
            .unwrap()
            .then((res) => {
                handleModal();
            })
            .catch((err) => {});

        setLoading(false);
    };

    //** register form fields
    const { ref: refNewPassword, ...restNewPassword } = register('newPassword');
    const { ref: refConfirmPassword, ...restConfirmPassword } = register('confirmPassword');
    const { ref: refSendEmail, ...restSendEmail } = register('sendEmail');
    const { ref: refIsPasswordChangeRequired, ...restIsPasswordChangeRequired } = register('isPasswordChangeRequired');

    const newPasswordValue = watch('newPassword');
    useEffect(() => {
        validatePassword(newPasswordValue);
    }, [newPasswordValue]);

    useEffect(() => {
        reset();
    }, [!open]);

    return (
        <Modal isOpen={open} className="modal-dialog-centered">
            <Form onSubmit={handleSubmit(onSubmit)}>
                <ModalHeader className="mb-1" close={CloseBtn} toggle={() => handleModal()} tag="div">
                    <h5 className="modal-title"> Reset Password</h5>
                </ModalHeader>
                <ModalBody className="flex-grow-1">
                    <Row>
                        <Col md="12" sm="12" className="mb-1">
                            <InputPasswordToggle
                                id="newPassword"
                                name="newPassword"
                                label="New Password"
                                htmlFor="merge-newPassword"
                                invalid={errors.newPassword && true}
                                {...restNewPassword}
                                innerRef={refNewPassword}
                                onCopy={(e) => e.preventDefault()}
                                onCut={(e) => e.preventDefault()}
                                onPaste={(e) => e.preventDefault()}
                            />
                            {errors && errors.newPassword && <FormFeedback>{errors.newPassword.message}</FormFeedback>}
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <InputPasswordToggle
                                id="confirmPassword"
                                name="confirmPassword"
                                label="Confirm Password"
                                htmlFor="merge-confirmPassword"
                                invalid={errors.confirmPassword && true}
                                {...restConfirmPassword}
                                innerRef={refConfirmPassword}
                                onCopy={(e) => e.preventDefault()}
                                onCut={(e) => e.preventDefault()}
                                onPaste={(e) => e.preventDefault()}
                            />
                            {errors && errors.confirmPassword && <FormFeedback>{errors.confirmPassword.message}</FormFeedback>}
                        </Col>
                        <Col xs={12}>
                            <p className="fw-bolder">Password requirements:</p>
                            <ul className="list-unstyled mb-1 pb-1 border-bottom">
                                <li className="mb-50">
                                    {isLengthValid ? (
                                        <CheckCircle size={14} className="text-success me-1" />
                                    ) : (
                                        <Circle size={14} className="text-muted me-1" />
                                    )}
                                    <span className={isLengthValid ? 'text-success' : ''}>
                                        Minimum 8 characters long - the more, the better
                                    </span>
                                </li>
                                <li className="mb-50">
                                    {hasLowercase ? (
                                        <CheckCircle size={14} className="text-success me-1" />
                                    ) : (
                                        <Circle size={14} className="text-muted me-1" />
                                    )}
                                    <span className={hasLowercase ? 'text-success' : ''}>At least one lowercase character</span>
                                </li>
                                <li>
                                    {hasNumberAndSymbol ? (
                                        <CheckCircle size={14} className="text-success me-1" />
                                    ) : (
                                        <Circle size={14} className="text-muted me-1" />
                                    )}
                                    <span className={hasNumberAndSymbol ? 'text-success' : ''}>At least one number and symbol</span>
                                </li>
                            </ul>
                        </Col>
                        <Col md="12" sm="4">
                            <div className="form-check mb-1">
                                <Label>
                                    <Input
                                        id="sendEmail"
                                        name="sendEmail"
                                        type="checkbox"
                                        className="form-check-input-lg"
                                        {...restSendEmail}
                                        innerRef={refSendEmail}
                                        size={100}
                                    />
                                    <span className="m-1">Email the sign-in info.</span>
                                </Label>
                            </div>
                        </Col>
                        <Col md="12" sm="6">
                            <div className="form-check mb-1">
                                <Label>
                                    <Input
                                        id="changeOnLogin"
                                        name="changeOnLogin"
                                        type="checkbox"
                                        className="form-check-control"
                                        {...restIsPasswordChangeRequired}
                                        innerRef={refIsPasswordChangeRequired}
                                        size={100}
                                    />
                                    <span className="m-1">Require this user to change their password when they first sign in.</span>
                                </Label>
                            </div>
                        </Col>
                    </Row>
                </ModalBody>
                <ModalFooter>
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

                    {/* <Button disabled={loading} color="primary" type="submit">
                        {loading && <Spinner color="white" size="sm" />}
                        <span className={loading ? 'ms-50' : ''}>Submit</span>
                    </Button> */}
                    {/* <Button disabled={buttonStatus} color="primary" type="submit">
                        Submit
                    </Button> */}
                    <Button
                        className="mr-1"
                        outline
                        color="secondary"
                        onClick={() => {
                            reset();
                        }}
                        disabled={loading}
                    >
                        Reset
                    </Button>
                    <Button color="secondary" onClick={() => handleModal()} outline disabled={loading} className="mr-1">
                        Cancel
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
};

export default PasswordModal;
