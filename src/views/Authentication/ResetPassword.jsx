// ** React Imports
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom';

// ** Icons Imports
import { ChevronLeft } from 'react-feather';

// ** Custom Components
import InputPassword from '@components/input-password-toggle';

// ** Reactstrap Imports
import { Card, CardBody, CardTitle, CardText, Form, Label, Button, Col, FormFeedback } from 'reactstrap';
import * as yup from 'yup';
import { yupResolver } from '@hookform/resolvers/yup';
// ** Styles
import '@styles/react/pages/page-authentication.scss';
import { useForm, Controller } from 'react-hook-form';
import InputPasswordToggle from '@components/input-password-toggle';
import axios from '@src/service/axios';
import { toast } from 'react-toastify';
import { useEffect } from 'react';

const ResetPassword = () => {
    console.log('reset password');
    // const { id } = useParams();

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const id = queryParams.get('token');
    const navigate = useNavigate();

    const passwordRegex = /^(?=\S*[a-z])(?=\S*[A-Z])(?=\S*\d)(?=\S*[^\w\s])\S{8,}$/;

    const validationScheme = yup.object().shape({
        // newPassword: yup.string().required("Password is required").min(8, "Min 8 characters are required"),

        newPassword: yup
            .string()
            .matches(
                passwordRegex,
                'Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters '
            )
            .min(8, 'Min length 8')
            .required('Password is required.')
            .nullable(),
        // confirmPassword: yup
        //     .string()
        //     .required("Confirm Password is required")
        //     .min(8, "Min 8 characters are required")
        //     .oneOf([yup.ref("newPassword"), null], "Passwords must match"),
        confirmPassword: yup
            .string()
            .matches(
                passwordRegex,
                'Must contain at least one number and one uppercase and lowercase letter, and at least 8 or more characters '
            )
            .min(8, 'Min length 8')
            .required('Confirm Password is required.')
            .oneOf([yup.ref('newPassword'), null], 'Passwords must match')
            .nullable()
    });
    const {
        handleSubmit,
        control,
        formState: { errors }
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme),
        defaultValues: { newPassword: '', confirmPassword: '' }
    });

    const onSubmit = async (data) => {
        // console.log();

        await axios
            .post(`/resetPassword?token=${id}&newPassword=${data?.newPassword}&confirmPassword=${data?.confirmPassword}`, data)
            .then((res) => {
                toast.success(res?.data?.message || 'Password Reset successfully');
                navigate('/login');
            })
            .catch((err) => {
                console.log('some errr', err);
                // 401
                if (err?.response?.status == 401) {
                    navigate('/session-expired');
                }
                // 404
                else if (err?.response?.status == 404) {
                    navigate('/user-not-found');
                }
                // 500
                else if (err?.response?.status == 500) {
                    navigate('/internal-server-error');
                }
                // 406
                else if (err?.response?.status == 406) {
                    navigate('/user-already-verified');
                } else {
                    toast.error(err?.response?.data?.message || 'Something went wrong');
                }
            });
    };

    const verifyToken = async () => {
        return await axios.get('/validate-token?token=' + id).catch((err) => {
            console.log('some errr', err?.response?.data?.message);

            // 401
            if (err?.response?.status == 401) {
                navigate('/session-expired');
            }
            // 404
            else if (err?.response?.status == 404) {
                navigate('/user-not-found');
            }
            // 500
            else if (err?.response?.status == 500) {
                navigate('/internal-server-error');
            }
            // 406
            else if (err?.response?.status == 406) {
                navigate('/user-already-verified');
            } else {
                toast.error(err?.response?.data?.message || 'Something went wrong');
            }
        });
    };
    useEffect(() => {
        // verifyToken();
    }, []);

    return (
        <div className="auth-wrapper auth-basic px-2">
            <div className="auth-inner my-2">
                <Card className="mb-0">
                    <CardBody>
                        <Link className="brand-logo" to="/" onClick={(e) => e.preventDefault()}>
                            <svg viewBox="0 0 139 95" version="1.1" height="28">
                                <defs>
                                    <linearGradient x1="100%" y1="10.5120544%" x2="50%" y2="89.4879456%" id="linearGradient-1">
                                        <stop stopColor="#000000" offset="0%"></stop>
                                        <stop stopColor="#FFFFFF" offset="100%"></stop>
                                    </linearGradient>
                                    <linearGradient x1="64.0437835%" y1="46.3276743%" x2="37.373316%" y2="100%" id="linearGradient-2">
                                        <stop stopColor="#EEEEEE" stopOpacity="0" offset="0%"></stop>
                                        <stop stopColor="#FFFFFF" offset="100%"></stop>
                                    </linearGradient>
                                </defs>
                                <g id="Page-1" stroke="none" strokeWidth="1" fill="none" fillRule="evenodd">
                                    <g id="Artboard" transform="translate(-400.000000, -178.000000)">
                                        <g id="Group" transform="translate(400.000000, 178.000000)">
                                            <path
                                                d="M-5.68434189e-14,2.84217094e-14 L39.1816085,2.84217094e-14 L69.3453773,32.2519224 L101.428699,2.84217094e-14 L138.784583,2.84217094e-14 L138.784199,29.8015838 C137.958931,37.3510206 135.784352,42.5567762 132.260463,45.4188507 C128.736573,48.2809251 112.33867,64.5239941 83.0667527,94.1480575 L56.2750821,94.1480575 L6.71554594,44.4188507 C2.46876683,39.9813776 0.345377275,35.1089553 0.345377275,29.8015838 C0.345377275,24.4942122 0.230251516,14.560351 -5.68434189e-14,2.84217094e-14 Z"
                                                id="Path"
                                                className="text-primary"
                                                style={{ fill: 'currentColor' }}
                                            ></path>
                                            <path
                                                d="M69.3453773,32.2519224 L101.428699,1.42108547e-14 L138.784583,1.42108547e-14 L138.784199,29.8015838 C137.958931,37.3510206 135.784352,42.5567762 132.260463,45.4188507 C128.736573,48.2809251 112.33867,64.5239941 83.0667527,94.1480575 L56.2750821,94.1480575 L32.8435758,70.5039241 L69.3453773,32.2519224 Z"
                                                id="Path"
                                                fill="url(#linearGradient-1)"
                                                opacity="0.2"
                                            ></path>
                                            <polygon
                                                id="Path-2"
                                                fill="#000000"
                                                opacity="0.049999997"
                                                points="69.3922914 32.4202615 32.8435758 70.5039241 54.0490008 16.1851325"
                                            ></polygon>
                                            <polygon
                                                id="Path-2"
                                                fill="#000000"
                                                opacity="0.099999994"
                                                points="69.3922914 32.4202615 32.8435758 70.5039241 58.3683556 20.7402338"
                                            ></polygon>
                                            <polygon
                                                id="Path-3"
                                                fill="url(#linearGradient-2)"
                                                opacity="0.099999994"
                                                points="101.428699 0 83.0667527 94.1480575 130.378721 47.0740288"
                                            ></polygon>
                                        </g>
                                    </g>
                                </g>
                            </svg>
                            <h2 className="brand-text text-primary ms-1">Vuexy</h2>
                        </Link>
                        <CardTitle tag="h4" className="mb-1">
                            Reset Password 🔒
                        </CardTitle>
                        <CardText className="mb-2">Your new password must be different from previously used passwords</CardText>
                        <Form className="auth-reset-password-form mt-2" onSubmit={handleSubmit(onSubmit)}>
                            <Col className="mb-2" md={12}>
                                <Controller
                                    id="newPassword"
                                    name="newPassword"
                                    // defaultValue=""
                                    control={control}
                                    render={({ field }) => (
                                        <InputPasswordToggle
                                            label="New Password"
                                            htmlFor="newPassword"
                                            className="input-group-merge"
                                            invalid={errors?.newPassword && true}
                                            {...field}
                                            onPaste={(e) => e.preventDefault()}
                                            onCopy={(e) => e.preventDefault()}
                                            onCut={(e) => e.preventDefault()}
                                        />
                                    )}
                                />
                                {errors.newPassword && <FormFeedback className="d-block">{errors?.newPassword?.message}</FormFeedback>}
                            </Col>
                            <Col className="mb-2" md={12}>
                                <Controller
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    control={control}
                                    // defaultValue=""
                                    render={({ field }) => (
                                        <InputPasswordToggle
                                            label="Confirm Password"
                                            htmlFor="confirmPassword"
                                            className="input-group-merge"
                                            invalid={errors?.confirmPassword && true}
                                            {...field}
                                            onPaste={(e) => e.preventDefault()}
                                            onCopy={(e) => e.preventDefault()}
                                            onCut={(e) => e.preventDefault()}
                                        />
                                    )}
                                />
                                {errors.confirmPassword && (
                                    <FormFeedback className="d-block">{errors?.confirmPassword?.message}</FormFeedback>
                                )}
                            </Col>
                            <Button color="primary" block>
                                Set New Password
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

export default ResetPassword;
