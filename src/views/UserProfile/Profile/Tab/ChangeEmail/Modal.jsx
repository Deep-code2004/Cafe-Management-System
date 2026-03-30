import { Icon } from '@iconify/react/dist/iconify.js';
import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Badge, Button, Form, FormFeedback, Modal, ModalBody, ModalFooter, ModalHeader, Spinner } from 'reactstrap';
// ** Third Party Components
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import OTPInput from 'react-otp-input';
import { sendCode, verifyCode, verifyEmailChange } from '../../store';
import SweetAlert2 from 'react-sweetalert2';
import { X } from 'react-feather';

const OtpModal = ({ open, handleModal, formatTimer, timer, email, setEmailValue, startTimer }) => {
    const dispatch = useDispatch();
    const [buttonStatus, setButtonStatus] = useState(false);
    const [swalProps, setSwalProps] = useState({});
    const [loading, setLoading] = useState(false);
    const [isNote, setIsNote] = useState(true);
    const [attemptCount, setAttemptCount] = useState(0);

    const NoteCloseBtn = <X className="cursor-pointer" size={15} onClick={() => setIsNote(false)} />;

    // Yup validations
    const validationScheme = yup.object().shape({
        otp: yup.number().required('OTP is required.').typeError('OTP must be a number.').nullable()
    });

    // Hook Form
    const {
        setValue,
        watch,
        getValues,
        reset,
        handleSubmit,
        formState: { errors }
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme)
    });

    // Submit Function
    const onSubmit = async () => {
        // setButtonStatus(true);
        setLoading(true);
        let otpData = getValues('otp');
        const groupData = {
            code: otpData,
            email
        };
        await dispatch(verifyCode(groupData))
            .unwrap()
            .then((res) => {
                // setButtonStatus(false);
                setLoading(false);
                handleModal();
                setSwalProps({
                    show: true,
                    title: 'Email Updated',
                    icon: 'success',
                    text: 'Your email address has been successfully updated!'
                });
                setEmailValue('');
                dispatch(verifyEmailChange());
                reset({});
            })
            .catch((err) => {
                if (attemptCount < 4) {
                    setAttemptCount((prev) => prev + 1);
                } else {
                    handleModal();
                    setAttemptCount(0);
                }
                reset({});
                console.log('err', err);
                // setButtonStatus(false);
                setLoading(false);
            });
    };

    const sentOtp = async (email) => {
        await dispatch(sendCode(email))
            .unwrap()
            .then((res) => {
                startTimer();
            })
            .catch((err) => {
                console.log('err', err);
            });
    };

    useEffect(() => {
        reset({});
    }, [open]);

    return (
        <Fragment>
            <Modal size="md" isOpen={open} className="modal-dialog-centered">
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <ModalHeader className="mb-1" toggle={handleModal} tag="div">
                        <h5 className="modal-title d-flex align-items-center mb-0">Enter OTP</h5>
                    </ModalHeader>
                    <ModalBody>
                        <div className="d-flex align-items-center gap-1 mb-1">
                            <span className="border" style={{ padding: '10px', borderRadius: '6px' }}>
                                <Icon icon="clarity:email-line" width={24} height={24} />
                            </span>
                            <div>
                                <h4 className="mb-0 fw-bolder">Check your email</h4>
                                <span>
                                    We sent a OTP to <span className="text-decoration-underline fw-bolder">{email}</span>
                                </span>
                            </div>
                        </div>
                        <div className="d-flex flex-column align-items-start" style={{ marginBottom: '6px', gap: '6px' }}>
                            <OTPInput
                                isInputNum
                                name="otp"
                                id="otp"
                                shouldAutoFocus={true}
                                onChange={(otp) => setValue('otp', otp)}
                                inputStyle="inputStyle"
                                containerStyle="otp-container"
                                numInputs={6}
                                value={watch('otp', '')}
                                renderInput={(props, index) => (
                                    <input
                                        {...props}
                                        type="number"
                                        className={`form-control`}
                                        style={{
                                            marginBottom: '2px',
                                            marginRight: index < 5 ? '10px' : '0',
                                            textAlign: 'center'
                                        }}
                                    />
                                )}
                            />
                            {errors && errors?.otp && <FormFeedback className="d-block">{errors?.otp?.message}</FormFeedback>}
                            {timer > 0 ? (
                                <span className="d-flex align-self-end">{formatTimer()}</span>
                            ) : (
                                <span className="d-flex align-self-end align-items-center" style={{ fontSize: '12px' }}>
                                    Didn't get a OTP?&nbsp;
                                    <span
                                        role="button"
                                        className="text-decoration-underline fw-bolder"
                                        style={{ color: 'black' }}
                                        onClick={() => sentOtp({ email }, reset({}))}
                                    >
                                        Click to resend
                                    </span>
                                </span>
                            )}
                            {isNote && (
                                <Badge
                                    tag="div"
                                    className="full-width d-flex flex-column align-items-start"
                                    color="light-primary"
                                    style={{ padding: '10px' }}
                                >
                                    <div style={{ gap: '4px' }} className="d-flex align-items-center justify-content-between full-width">
                                        <div>
                                            <span style={{ fontWeight: '500' }}>
                                                Please note that the verification OTP is valid only for 15 minutes.
                                            </span>
                                        </div>
                                        <span style={{ lineHeight: '1' }}>{NoteCloseBtn}</span>
                                    </div>
                                </Badge>
                            )}
                        </div>
                    </ModalBody>
                    <ModalFooter className="d-flex justify-content-end">
                        <Button className="me-1" disabled={loading} color="primary" type="submit">
                            {loading && <Spinner color="white" size="sm" />}
                            <span className={loading ? 'ms-50' : ''}>Submit</span>
                        </Button>
                        {/* <Button type="submit" disabled={buttonStatus} color="primary">
                            Submit
                        </Button> */}
                        <Button
                            outline
                            color="primary"
                            onClick={() => {
                                handleModal();
                                reset({});
                            }}
                            disabled={loading}
                        >
                            Cancel
                        </Button>
                    </ModalFooter>
                </Form>
            </Modal>
            <SweetAlert2 {...swalProps} />
        </Fragment>
    );
};

export default OtpModal;
