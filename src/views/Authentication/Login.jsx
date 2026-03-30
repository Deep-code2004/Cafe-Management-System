/** @format */

// ** React Imports
import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// * React Hook Form & Validation
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';

// ** Redux & Store
import { useDispatch } from 'react-redux';
import { handleLogin } from '@store/authentication';

// ** UI Components & Custom Hooks
import InputPasswordToggle from '@components/input-password-toggle';
import showLoader from '@components/loader';
import { useSkin } from '@hooks/useSkin';

// ** React Components
import { Row, Col, Form, Input, Label, Button, CardText, CardTitle, FormFeedback } from 'reactstrap';

import { toast } from 'react-toastify';
import { X } from 'react-feather';

// ** Utilities & Config
import service from '@src/service/constant';
import axios from 'axios';
import { handleImageError } from '@utils';
import themeConfig from '@configs/themeConfig';

// ** Assets
import Logo from '../../assets/images/logo/logo.png';

// ** Styles
import '@styles/react/pages/page-authentication.scss';

const Login = () => {
    // * States
    const [buttonStatus, setButtonStatus] = useState(false);

    // ** Hooks
    const { skin } = useSkin();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const illustration = skin === 'dark' ? 'login-v2-dark.svg' : 'login-v2.svg',
        source = require(`@src/assets/images/pages/${illustration}`).default;

    const onSubmit = async (data) => {
        // const deviceName = await getDeviceInfo();
        // const location = await getLocationByIP();
        showLoader(true);
        setButtonStatus(true);
        try {
            let res;
            const payload = {
                email: data?.email,
                password: data?.password,
                rememberMe: data?.rememberMe
            };

            res = await axios.post(service.API_URL + '/api/v1/admin/login', payload, {
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            console.log('userData', res);

            // Map new API response to the format expected by Redux state
            const mappedData = {
                userData: res.data.data?.user || res.data.data,
                accessToken: res.data.data?.token || res.data.token
            };

            dispatch(handleLogin(mappedData));
            if (mappedData.userData.isPasswordChangeRequired) {
                navigate('/change-password');
                showLoader(false);
                return;
            }
            navigate('/select-role');
            showLoader(false);
            setButtonStatus(false);
        } catch (err) {
            console.log(err);

            console.log(err.message);
            toast.error(err.response?.data?.message || 'Something went wrong!');
            showLoader(false);
            setButtonStatus(false);
        }
    };

    // * Yup Validation Schema
    const validationScheme = () =>
        yup.object().shape({
            ...{
                email: yup.string().email('Must be a valid email.').required('Email is required'),
                password: yup.string().required('Password is required')
            }
        });

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm({
        mode: 'onChange',
        // resolver,
        resolver: yupResolver(validationScheme()),
        key: 'password',
        // defaultValues: defaultValues
        defaultValues: {
            email: '',
            password: '',
            mobile: '',
            otp: ''
        }
    });

    const { ref: refEmail, ...restEmail } = register('email');
    const { ref: refPassword, ...restPassword } = register('password');
    const { ref: refRememberMe, ...restRememberMe } = register('rememberMe');

    useEffect(() => {
        reset({
            email: import.meta.env.NODE_ENV !== 'production' ? 'admin@example.com' : '',
            password: import.meta.env.NODE_ENV !== 'production' ? 'password123' : ''
        });
    }, []);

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
                    {/* <h2 className="brand-text text-primary ms-1">{themeConfig.app.appName}</h2> */}
                </Link>
                <Col className="d-none d-lg-flex align-items-center p-5" lg="8" sm="12">
                    <div className="w-100 d-lg-flex align-items-center justify-content-center px-5">
                        <img className="img-fluid" src={source} alt="Login Cover" onError={handleImageError} />
                    </div>
                </Col>
                <Col className="d-flex align-items-center auth-bg px-2 p-lg-5" lg="4" sm="12">
                    <Col className="px-xl-2 mx-auto" sm="8" md="6" lg="12">
                        <CardTitle tag="h2" className="fw-bold mb-1">
                            Welcome! 👋
                        </CardTitle>
                        <CardText className="mb-2">Please sign-in to your account and start the adventure</CardText>
                        <Form className="auth-login-form mt-2" onSubmit={handleSubmit(onSubmit)}>
                            <>
                                <div className="mb-1">
                                    <Label className="form-label" for="login-email">
                                        Email
                                    </Label>
                                    <Input
                                        tabIndex="1"
                                        name="email"
                                        type="email"
                                        defaultValue={import.meta.env.VITE_NODE_ENV === 'development' ? 'admin@example.com' : ''}
                                        placeholder="john@example.com"
                                        invalid={errors.email && true}
                                        {...restEmail}
                                        innerRef={refEmail}
                                    />
                                    {errors && errors.email && <FormFeedback>{errors.email.message}</FormFeedback>}
                                </div>
                                <div className="mb-1">
                                    <div className="d-flex justify-content-between">
                                        <Label className="form-label" for="login-password">
                                            Password
                                        </Label>
                                        <Link to="/forget-password">
                                            <small>Forgot Password?</small>
                                        </Link>
                                    </div>
                                    <InputPasswordToggle
                                        key="password"
                                        tabIndex="2"
                                        defaultValue={import.meta.env.VITE_NODE_ENV === 'development' ? 'password123' : ''}
                                        className="input-group-merge"
                                        htmlFor="merge-password"
                                        invalid={errors.password && true}
                                        {...restPassword}
                                        innerRef={refPassword}
                                        onPaste={(e) => e.preventDefault()}
                                        onCopy={(e) => e.preventDefault()}
                                        onCut={(e) => e.preventDefault()}
                                    />
                                    {errors && errors.password && <FormFeedback>{errors.password.message}</FormFeedback>}
                                </div>
                            </>

                            <div className="form-check mb-1">
                                <Input
                                    type="checkbox"
                                    id="remember-me"
                                    className="form-check-control"
                                    {...restRememberMe}
                                    innerRef={refRememberMe}
                                />
                                <Label className="form-check-label" for="remember-me">
                                    Remember Me
                                </Label>
                            </div>
                            <Row>
                                <Col md="12">
                                    <Button type="submit" disabled={buttonStatus} color="primary" block>
                                        Sign in
                                    </Button>
                                </Col>
                            </Row>
                        </Form>
                    </Col>
                </Col>
            </Row>
        </div>
    );
};

export default Login;
