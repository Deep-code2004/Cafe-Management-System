// ** React Imports
import { Link, useNavigate } from 'react-router-dom';

// ** Icons Imports
import { ChevronLeft } from 'react-feather';

// ** Reactstrap Imports
import { Card, CardBody, CardTitle, CardText, Form, Label, Input, Button, FormFeedback } from 'reactstrap';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
// theme config import
import themeConfig from '@configs/themeConfig';
// Axios Imports
import axios from '@src/service/axios';
import { toast } from 'react-toastify';
// Loader Components
import showLoader from '@components/loader';
// ** Styles
import '@styles/react/pages/page-authentication.scss';
import { useState } from 'react';
import service from '@src/service/constant';
import { handleImageError } from '@utils';
const ForgotPassword = () => {
    const navigate = useNavigate();
    const validationScheme = yup.object().shape({
        email: yup.string().email('Must be a valid email.').max(255).required('Email is required')
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme)
    });

    const [isDisabled, setIsDisabled] = useState(false);

    const onSubmit = async (data) => {
        showLoader(true);
        setIsDisabled(true);
        await axios
            .post(service.API_URL + '/api/v1/forgotPassword', data)
            .then((res) => {
                reset();
                toast.success(res?.data?.message || 'Mail send successfully');
                navigate('/login');
            })
            .catch((err) => {
                console.log('err', err);
                toast.error(err?.response?.data?.message || 'Something went wrong!');
            });

        setIsDisabled(false);
        showLoader(false);
    };

    const { ref: refEmail, ...restEmail } = register('email');

    return (
        <div className="auth-wrapper auth-basic px-2">
            <div className="auth-inner my-6">
                <Link className="brand-logo mb-3" to="/" onClick={(e) => e.preventDefault()}>
                    <img src={themeConfig.app.appLogo} alt="logo" height="auto" width="50%" onError={handleImageError} />
                    {/* <h2 className="brand-text text-primary ms-1">{themeConfig.app.appName}</h2> */}
                </Link>
                <Card className="mb-0">
                    <CardBody>
                        <CardTitle tag="h4" className="mb-1">
                            Forgot Password? 🔒
                        </CardTitle>
                        <CardText className="mb-2">Enter your email and we'll send you instructions to reset your password.</CardText>
                        <Form className="auth-forgot-password-form mt-2" onSubmit={handleSubmit(onSubmit)}>
                            <div className="mb-1">
                                <Label className="form-label" for="login-email">
                                    Email
                                </Label>
                                <Input
                                    autoFocus
                                    name="email"
                                    type="email"
                                    placeholder="username@example.com"
                                    invalid={errors.email && true}
                                    {...restEmail}
                                    innerRef={refEmail}
                                />
                                {errors && errors.email && <FormFeedback>{errors.email.message}</FormFeedback>}
                            </div>
                            <Button disabled={isDisabled} type="submit" color="primary" block>
                                Send Link
                            </Button>
                        </Form>
                        <p className="text-center mt-2">
                            <Link to="/login">
                                <ChevronLeft className="rotate-rtl me-25" size={14} />
                                <span className="align-middle">Back to login</span>
                            </Link>
                        </p>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};

export default ForgotPassword;
