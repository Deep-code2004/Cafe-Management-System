// ** React Imports
import { useEffect, useState } from 'react';

// ** React Router Dom
import { useNavigate } from 'react-router-dom';
// ** Third Party Components
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { Icon } from '@iconify/react';
import { useSkin } from '@hooks/useSkin';

// ** Reactstrap Imports
import { Card, CardHeader, CardBody, Button, Form, Input, InputGroup, InputGroupText, FormFeedback, Row, Col } from 'reactstrap';
import { clearEmail, sendCode, verifyEmailChange } from '../../store';
import OtpModal from './Modal';
import { Trash2 } from 'react-feather';
import { useParams } from 'react-router-dom';

const EmailValidation = ({ active }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { skin } = useSkin();

    const { id } = useParams();

    const isEmailVerified = useSelector((state) => state.profile.email);

    // ** Submit Button Status
    const [buttonStatus, setButtonStatus] = useState(false);
    const [modal, setModal] = useState(false);
    const [timer, setTimer] = useState(0);
    const [emailValue, setEmailValue] = useState('');

    const validationScheme = yup.object().shape({
        email: yup.string().email('Invalid email address').required('Email is required.').nullable()
    });

    // ** Hook Form
    const {
        register,
        handleSubmit,
        getValues,
        setValue,
        formState: { errors }
    } = useForm({ mode: 'onChange', resolver: yupResolver(validationScheme) });

    // ** Submit Function
    const onSubmit = async (data) => {
        setButtonStatus(true);
        const formData = {
            email: data?.email
        };
        await dispatch(sendCode(formData))
            .unwrap()
            .then((res) => {
                dispatch(verifyEmailChange());
                handleModal();
                setButtonStatus(false);
                startTimer();
            })
            .catch((err) => {
                console.log('err', err);
                setButtonStatus(false);
            });
    };

    const handleModal = () => {
        setModal(!modal);
    };

    const { ref: refEmail, ...restEmail } = register('email');

    const email = getValues('email');

    // Function to start the timer
    const startTimer = () => {
        setTimer(60); // 1 minute
        const intervalId = setInterval(() => {
            setTimer((prevTimer) => {
                if (prevTimer <= 0) {
                    clearInterval(intervalId);
                }
                return prevTimer - 1;
            });
        }, 1000);
    };

    const formatTimer = () => {
        const minutes = Math.floor(timer / 60);
        const seconds = timer % 60;
        const formattedSeconds = seconds === 60 ? '00' : String(seconds).padStart(2, '0');
        return `${String(minutes).padStart(2, '0')}:${formattedSeconds}`;
    };

    const handleDelete = async () => {
        await dispatch(clearEmail());
    };
    const checkEmail = async () => {
        await dispatch(verifyEmailChange());
    };
    useEffect(() => {
        if (active === 'change-email') {
            checkEmail();
        }
    }, [active]);
    useEffect(() => {
        setEmailValue(isEmailVerified);
        setValue('email', isEmailVerified);
    }, [isEmailVerified]);

    return (
        <>
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <span className="header-label dark-mode " style={{ fontSize: '16px' }}>
                        Change Email Address
                    </span>
                </CardHeader>
                <CardBody>
                    <Row className="border-bottom">
                        <p
                            style={{
                                fontSize: '13px',
                                color: skin === 'dark' ? '#b4b7bd' : '#6e6b7b',
                                width: '830px',
                                marginBottom: '7px'
                            }}
                        >
                            Update your email address associated with your account.
                        </p>
                    </Row>

                    <Form onSubmit={handleSubmit(onSubmit)}>
                        <Row className="mb-1 align-items-center pt-1">
                            <Col sm="12">
                                <span
                                    className="dark-mode"
                                    style={{
                                        display: 'block',
                                        color: skin === 'dark' ? '#ffffff' : '#000000',
                                        marginBottom: '5px',
                                        fontWeight: '600',
                                        fontSize: '14px'
                                    }}
                                >
                                    New Email Address<span className="text-danger">*</span>
                                </span>
                                <Col sm="5">
                                    <div>
                                        <div className="d-flex align-items-center gap-1" style={{ marginBottom: '5px' }}>
                                            <InputGroup className={`input-group-merge ${errors.email ? 'is-invalid' : ''}`}>
                                                <InputGroupText>
                                                    <Icon icon="mdi:email" width={20} height={20} />
                                                </InputGroupText>
                                                <Input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    // disabled={token}
                                                    value={emailValue}
                                                    placeholder="Enter your new email"
                                                    invalid={errors.email && true}
                                                    {...restEmail}
                                                    innerRef={refEmail}
                                                    onChange={(e) => setEmailValue(e.target.value)}
                                                />
                                                {errors && errors.email && <FormFeedback>{errors.email.message}</FormFeedback>}
                                            </InputGroup>
                                            {isEmailVerified && (
                                                <Button onClick={handleDelete} className="btn-icon" outline color="danger">
                                                    <Trash2 size={16} />
                                                </Button>
                                            )}
                                        </div>
                                        <span>This will be your new primary email address.</span>
                                    </div>
                                </Col>
                            </Col>
                            {isEmailVerified && (
                                <Col sm="12">
                                    <div className="d-flex flex-column align-items-start mt-1">
                                        <p className="mb-0">
                                            Your email address <span className="fw-bolder">({isEmailVerified})</span> will not change until
                                            it's been verified.&nbsp;
                                            <span
                                                role="button"
                                                className="fw-bolder"
                                                style={{ color: '#0e4d90' }}
                                                onClick={handleSubmit(onSubmit)}
                                            >
                                                Resend verification email
                                            </span>
                                        </p>
                                    </div>
                                </Col>
                            )}
                        </Row>

                        <Row>
                            <Col xs={12}>
                                <span className="fw-bolder" style={{ fontSize: '14px', color: skin === 'dark' ? '#ffffff' : '#000000' }}>
                                    Email requirements:
                                </span>
                                <ul className="ps-1 ms-25" style={{ fontSize: '13px', marginTop: '8px' }}>
                                    <li className="mb-50">
                                        <span className="fw-bolder">Enter your new email address</span> in the provided field.
                                    </li>
                                    <li className="mb-50">
                                        <span className="fw-bolder">Click "Verify Email" </span>to receive a verification OTP in your new
                                        email inbox.
                                    </li>
                                    <li className="mb-50">
                                        <span className="fw-bolder">Check your email </span>for the OTP we just sent you.
                                    </li>
                                    <li className="mb-50">
                                        <span className="fw-bolder">Enter the OTP </span>in the pop-up window (modal) that appears.
                                    </li>
                                    <li className="mb-50">
                                        <span className="fw-bolder">Click "Submit". </span>
                                        If the OTP matches, your email will be successfully updated.
                                    </li>
                                </ul>
                            </Col>

                            <Col className="mt-1" sm="12">
                                <Button
                                    type="submit"
                                    color="primary"
                                    className="me-1"
                                    disabled={buttonStatus}
                                    onClick={() => {
                                        handleSubmit();
                                    }}
                                >
                                    Send Verification OTP
                                </Button>
                                <Button
                                    style={{ color: skin === 'dark' ? '#ffffff' : '#6f6c7c' }}
                                    outline
                                    disabled={buttonStatus}
                                    color="secondary"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        navigate(-1);
                                    }}
                                >
                                    Cancel
                                </Button>
                            </Col>
                        </Row>
                    </Form>
                </CardBody>
                <OtpModal
                    open={modal}
                    handleModal={handleModal}
                    formatTimer={formatTimer}
                    timer={timer}
                    email={email}
                    setEmailValue={setEmailValue}
                    startTimer={startTimer}
                />
            </Card>
        </>
    );
};

export default EmailValidation;
