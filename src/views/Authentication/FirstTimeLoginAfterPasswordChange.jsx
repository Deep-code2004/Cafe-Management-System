// ** React Imports
import { Link, useParams, useNavigate } from 'react-router-dom';

import themeConfig from '@src/configs/themeConfig';
// ** Icons Imports
import { ChevronLeft } from 'react-feather';

// ** Custom Components
import InputPassword from '@components/input-password-toggle';

// ** Reactstrap Imports
import { Card, CardBody, CardTitle, CardText, Form, Label, Button, Col, FormFeedback, Row } from 'reactstrap';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
// ** Styles
import '@styles/react/pages/page-authentication.scss';
import { useForm, Controller } from 'react-hook-form';
import InputPasswordToggle from '@components/input-password-toggle';
import axios from '@src/service/axios';
import { toast } from 'react-toastify';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useSkin } from '@hooks/useSkin';
import { changeAccessToken, handleLogout } from '@store/authentication';
import { handleImageError } from '@utils';
const FirstTimeLoginAfterPasswordChange = () => {
    // ** Hooks
    const { skin } = useSkin();

    const illustration = skin === 'dark' ? 'reset-password-v2-dark.svg' : 'reset-password-v2.svg';
    const source = require(`@src/assets/images/pages/${illustration}`).default;
    const navigate = useNavigate();
    const dispatch = useDispatch();

    // ** Submit Button Status
    const [buttonStatus, setButtonStatus] = useState(false);

    const validationScheme = yup.object().shape({
        oldPassword: yup.string().required('Old Passwod is required.'),
        newPassword: yup.string().min(8, 'New Password must be at least 8 characters').required('New Password is required.'),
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
        formState: { errors }
    } = useForm({ mode: 'onChange', resolver: yupResolver(validationScheme) });

    // update profile
    const updatePassword = async (data) => {
        return await axios.put('/change-password', data, {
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
                navigate('/login');
            })
            .catch((err) => {
                setButtonStatus(false);
                toast.error(err.response?.data?.message || 'Something went wrong!');
            });
    };

    const { ref: refOldPassword, ...restOldPassword } = register('oldPassword');
    const { ref: refNewPassword, ...restNewPassword } = register('newPassword');
    const { ref: refConfirmPassword, ...restConfirmPassword } = register('confirmPassword');
    return (
        <div className="auth-wrapper auth-cover">
            <Row className="auth-inner m-0">
                <Link className="brand-logo" to="/" onClick={(e) => e.preventDefault()}>
                    <img
                        src={themeConfig.app.appLogo ? themeConfig.app.appLogo : Logo}
                        alt="logo"
                        height={40}
                        width="auto"
                        onError={handleImageError}
                    />
                </Link>
                <Col className="d-none d-lg-flex align-items-center p-5" lg="8" sm="12">
                    <div className="w-100 d-lg-flex align-items-center justify-content-center px-5">
                        <img className="img-fluid" src={source} alt="Login Cover" onError={handleImageError} />
                    </div>
                </Col>
                <Col className="d-flex align-items-center auth-bg px-2 p-lg-5" lg="4" sm="12">
                    <Col className="px-xl-2 mx-auto" sm="8" md="6" lg="12">
                        <CardTitle tag="h2" className="fw-bold mb-1">
                            Reset Password 🔒
                        </CardTitle>
                        <CardText className="mb-2">Your new password must be different from previously used passwords</CardText>
                        <Form className="auth-reset-password-form mt-2" onSubmit={handleSubmit(onSubmit)}>
                            <Col md="" sm="12" className="mb-1">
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

                            <Col md="" sm="12" className="mb-1">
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
                            <Col md="" sm="12" className="mb-1">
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
                            <Button color="primary" disabled={buttonStatus}>
                                Set New Password
                            </Button>
                        </Form>
                        <p className="text-center mt-2">
                            <Link to="/login" onClick={() => dispatch(handleLogout())}>
                                <ChevronLeft className="rotate-rtl me-25" size={14} />
                                <span className="align-middle">Back to login</span>
                            </Link>
                        </p>
                    </Col>
                </Col>
            </Row>
        </div>
    );
};

export default FirstTimeLoginAfterPasswordChange;
