// ** React Imports
import { useState, useEffect, Fragment } from 'react';
import InputPasswordToggle from '@components/input-password-toggle';

// ** React Router Dom
import { useNavigate, useParams } from 'react-router-dom';

// ** Loader Import
import showLoader from '@components/loader';

// ** Third Party Components
import * as yup from 'yup';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { toast } from 'react-toastify';
import { changeAccessToken } from '@store/authentication';
import { useDispatch } from 'react-redux';
import { useSkin } from '@hooks/useSkin';

// ** Reactstrap Imports
import { CardFooter, Card, CardHeader, CardTitle, CardBody, Button, Form, Label, Input, FormFeedback, Row, Col } from 'reactstrap';

// ** Axios Import
import axios from '@src/service/axios';
import { CheckCircle, Circle } from 'react-feather';

const FormValidation = ({ isProfile }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { skin } = useSkin();

    // ** Submit Button Status
    const [buttonStatus, setButtonStatus] = useState(false);
    // ** State for password validation conditions
    const [isLengthValid, setIsLengthValid] = useState(false);
    const [hasLowercase, setHasLowercase] = useState(false);
    const [hasNumberAndSymbol, setHasNumberAndSymbol] = useState(false);

    // Password Regex
    const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*])/;

    // ** Function to validate password conditions
    const validatePassword = (password) => {
        setIsLengthValid(password?.length >= 8);
        setHasLowercase(/[a-z]/.test(password));
        setHasNumberAndSymbol(/(?=.*[0-9])(?=.*[!@#$%^&*])/.test(password));
    };

    const validationScheme = yup.object().shape({
        oldPassword: yup.string().required('Old Password is required.'),
        newPassword: yup
            .string()
            .matches(PASSWORD_REGEX, 'New Password must contain at least one lowercase letter, one number, and one special character')
            .min(8, 'New Password must be at least 8 characters')
            .required('New Password is required.'),
        confirmPassword: yup
            .string()
            .required('Confirm Password is required.')
            .oneOf([yup.ref('newPassword'), null], 'New Password and Confirm Password must match')
            .min(8, 'Password must be at least 8 characters')
    });

    // ** Hook Form
    const {
        reset,
        register,
        handleSubmit,
        watch,
        formState: { errors }
    } = useForm({ mode: 'onChange', resolver: yupResolver(validationScheme) });

    // update profile
    const updatePassword = async (data) => {
        return await axios.put('/profile/change-password', data, {
            headers: {
                'Content-Type': 'application/json'
            }
        });
    };

    // ** Submit Function
    const onSubmit = (data) => {
        const formData = {
            oldPassword: data.oldPassword,
            newPassword: data.newPassword,
            confirmPassword: data.confirmPassword
        };

        updatePassword(formData)
            .then((res) => {
                toast.success('Password updated successfully.');
                setButtonStatus(false);
                dispatch(changeAccessToken(res.data));
                reset();
                !isProfile && navigate(-1);
            })
            .catch((err) => {
                setButtonStatus(false);
                toast.error(err.response?.data?.message || 'Something went wrong!');
            });
    };

    const { ref: refOldPassword, ...restOldPassword } = register('oldPassword');
    const { ref: refNewPassword, ...restNewPassword } = register('newPassword');
    const { ref: refConfirmPassword, ...restConfirmPassword } = register('confirmPassword');

    // ** Watch password input and trigger validation
    const newPasswordValue = watch('newPassword');
    useEffect(() => {
        validatePassword(newPasswordValue);
    }, [newPasswordValue]);

    return (
        <Fragment>
            <Card>
                <CardHeader className="d-block pb-0 pt-1">
                    <span className="header-label dark-mode" style={{ fontSize: '16px' }}>
                        Change Password
                    </span>
                </CardHeader>
                <CardBody>
                    <Row className="border-bottom">
                        <p
                            style={{
                                fontSize: '13px',
                                width: '830px',
                                marginBottom: '7px',
                                color: skin === 'dark' ? '#b4b7bd' : '#6e6b7b'
                            }}
                        >
                            Change the password linked to your account for better security.
                        </p>
                    </Row>
                    <Form onSubmit={handleSubmit(onSubmit)}>
                        <Row>
                            <Col sm="6" className="mb-1 mt-1">
                                <InputPasswordToggle
                                    id="oldPassword"
                                    name="oldPassword"
                                    label="Old Password"
                                    htmlFor="merge-oldPassword"
                                    invalid={errors.oldPassword && true}
                                    {...restOldPassword}
                                    innerRef={refOldPassword}
                                    onPaste={(e) => e.preventDefault()}
                                    onCopy={(e) => e.preventDefault()}
                                    onCut={(e) => e.preventDefault()}
                                />
                                {errors && errors.oldPassword && <FormFeedback>{errors.oldPassword.message}</FormFeedback>}
                            </Col>
                        </Row>
                        <Row>
                            <Col sm="6" className="mb-1">
                                <InputPasswordToggle
                                    id="newPassword"
                                    name="newPassword"
                                    label="New Password"
                                    htmlFor="merge-newPassword"
                                    invalid={errors.newPassword && true}
                                    {...restNewPassword}
                                    innerRef={refNewPassword}
                                    onPaste={(e) => e.preventDefault()}
                                    onCopy={(e) => e.preventDefault()}
                                    onCut={(e) => e.preventDefault()}
                                />
                                {errors && errors.newPassword && <FormFeedback>{errors.newPassword.message}</FormFeedback>}
                            </Col>
                            <Col sm="6" className="mb-1">
                                <InputPasswordToggle
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    label="Confirm Password"
                                    htmlFor="merge-confirmPassword"
                                    invalid={errors.confirmPassword && true}
                                    {...restConfirmPassword}
                                    innerRef={refConfirmPassword}
                                    onPaste={(e) => e.preventDefault()}
                                    onCopy={(e) => e.preventDefault()}
                                    onCut={(e) => e.preventDefault()}
                                />
                                {errors && errors.confirmPassword && <FormFeedback>{errors.confirmPassword.message}</FormFeedback>}
                            </Col>
                            <Col xs={12}>
                                <span className="fw-bolder" style={{ fontSize: '15px', color: skin === 'dark' ? '#ffffff' : '#000000' }}>
                                    Password requirements:
                                </span>
                                <ul className="list-unstyled mt-1">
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
                            <Col className="mt-1" sm="12">
                                <Button type="submit" className="me-1" color="primary" disabled={buttonStatus}>
                                    Save changes
                                </Button>
                                <Button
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
            </Card>
        </Fragment>
    );
};

export default FormValidation;
