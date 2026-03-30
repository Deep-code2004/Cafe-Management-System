// ** React Imports
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useSkin } from '@hooks/useSkin';

// ** Reactstrap Imports
import { Row, Col, CardTitle, CardText, Button } from 'reactstrap';

// ** Styles
import '@styles/base/pages/authentication.scss';
import { useEffect } from 'react';
import themeConfig from '@configs/themeConfig';
import axios from 'axios';
import service from '@src/service/constant';
// import axios from '@service/axios';

import { toast } from 'react-toastify';
import { handleImageError } from '@utils';
const VerifyEmailCover = () => {
    // ** Hooks
    const { skin } = useSkin();
    const navigate = useNavigate();
    // const { id } = useParams();

    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const id = queryParams.get('token');

    const validateEmail = async () => {
        await axios
            .get(service.API_URL + '/api/v1/email-verify?token=' + id)
            .then((res) => {
                toast.success(res?.data?.message || 'Email Verified');
                navigate('/verification-success');
            })
            .catch((err) => {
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
                console.log('some errr', err?.response?.data?.message);
            });
    };
    const verifyToken = async () => {
        return await axios.get(service.API_URL + '/api/v1/validate-token?token=' + id).catch((err) => {
            console.log('some errr', err?.response?.data?.message);
            // 401;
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
        verifyToken();
    }, []);

    // let tempApiUrl = import.meta.env.BASE_URL_BACKEND + '/api/v1/email-verify' + `?token=` + token;

    const illustration = skin === 'dark' ? 'verify-email-illustration-dark.svg' : 'verify-email-illustration.svg';
    const source = require(`@src/assets/images/pages/${illustration}`).default;

    return (
        <div className="auth-wrapper auth-cover">
            <Row className="auth-inner m-0">
                <Link className="brand-logo" to="/" onClick={(e) => e.preventDefault()}>
                    <img src={themeConfig.app.appLogo} alt="logo" height="75px" onError={handleImageError} />
                </Link>
                <Col className="d-none d-lg-flex align-items-center p-5" lg="8" sm="12">
                    <div className="w-100 d-lg-flex align-items-center justify-content-center px-5">
                        <img className="img-fluid" src={source} alt="Login Cover" height={40} width="auto" onError={handleImageError} />
                    </div>
                </Col>
                <Col className="d-flex align-items-center auth-bg px-2 p-lg-5" lg="4" sm="12">
                    <Col className="px-xl-2 mx-auto" sm="8" md="6" lg="12">
                        <CardTitle tag="h2" className="fw-bolder mb-1">
                            Verify your email now ✉️
                        </CardTitle>
                        {/* <CardText className="mb-2">
                            We've sent a link to your email address: <span className="fw-bolder">hello@pixinvent.com</span> Please follow
                            the link inside to continue.
                        </CardText> */}
                        <CardText className="mb-2">Click on the below given link to verify your email Id.</CardText>
                        {/* <NavLink target={'_blank'} to={`192.168.29.174:5000/api/v1/email-verify?token=${id}`}> */}
                        <Button
                            block
                            // target="_blank"
                            // onClick={() => {
                            //     navigate(`192.168.29.174:5000/api/v1/email-verify?token=${id}`);
                            // }}
                            onClick={validateEmail}
                            color="primary"
                        >
                            Verify Email
                        </Button>
                        {/* </NavLink> */}

                        <p className="text-center mt-2">
                            {/* <span>Didn't receive an email? </span>
                            <a href="/" onClick={() => verifyEmail()}>
                                <span>Resend</span>
                            </a> */}
                            {/* <Button block tag={Link} to="/" color="primary">
                                Proceed to Login
                            </Button> */}
                        </p>
                    </Col>
                </Col>
            </Row>
        </div>
    );
};

export default VerifyEmailCover;
