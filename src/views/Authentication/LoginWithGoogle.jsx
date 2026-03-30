// ** React Imports
import { Link, useNavigate, useParams } from 'react-router-dom';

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
import { useEffect, useState } from 'react';
import service from '@src/service/constant';

// auth config import
import authConfig from '@src/auth/config.js';
import { useDispatch } from 'react-redux';
import { verifyToken } from '../../redux/authentication';

const LoginWithGoogle = () => {
    const { id } = useParams();
    const dispatch = useDispatch();

    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            console.log('lets do an api call here');
            localStorage.setItem(authConfig.storageTokenKeyName, JSON.stringify(id));
            dispatch(verifyToken());
            navigate('/dashboard');
        }
    }, [id]);

    return (
        <div className="auth-wrapper auth-basic px-2">
            <div className="auth-inner my-6">
                {/* <Link className="brand-logo mb-3" to="/" onClick={(e) => e.preventDefault()}>
                    <img src={themeConfig.app.appLogo} alt="logo" height="auto" width="50%" />
                    <h2 className="brand-text text-primary ms-1">{themeConfig.app.appName}</h2>
                </Link> */}
                <Card className="mb-0">
                    <CardBody>
                        <CardTitle tag="h4" className="mb-1">
                            JUST A MOMENT......
                        </CardTitle>
                    </CardBody>
                </Card>
            </div>
        </div>
    );
};

export default LoginWithGoogle;
