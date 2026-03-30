import React, { useState } from 'react';
import {
    Card,
    CardHeader,
    CardTitle,
    CardFooter,
    CardBody,
    Input,
    Label,
    Button,
    Form,
    FormFeedback,
    Row,
    Col,
    Spinner,
    InputGroup,
    CardText
} from 'reactstrap';
import { selectThemeColors } from '@utils';
import classnames from 'classnames';
import { Link } from 'react-feather';
import themeConfig from '@configs/themeConfig';
import { handleImageError } from '@utils';
import { useSkin } from '@hooks/useSkin';
import axios from '@src/service/axios';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { Plus } from 'react-feather';
import { AsyncPaginate } from 'react-select-async-paginate';
import { useDispatch, useSelector } from 'react-redux';
import { getUserRoleOptions } from '../Setup/Role/store';
import { handleLogin } from '@src/redux/authentication';
import { useNavigate } from 'react-router-dom';

const SelectRole = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { skin } = useSkin();
    const [buttonStatus, setButtonStatus] = useState(false);

    const illustration = skin === 'dark' ? 'login-v2-dark.svg' : 'login-v2.svg',
        source = require(`@src/assets/images/pages/${illustration}`).default;
    const user = useSelector((state) => state.auth.userData);

    const validationScheme = yup.object().shape({
        roleId: yup
            .object()
            .shape({ label: yup.string().required('Role is required.'), value: yup.string().required('Role is required.') })
            .required('Role is required.')
            .nullable()
    });

    const onSubmit = async (formData) => {
        console.log('hello');
        console.log(formData);
        setButtonStatus(true);
        try {
            const response = await axios.post('/role/set-current-role', { roleId: formData.roleId.value });
            
            // Map the response data to match what handleLogin expects ({ userData: {...}, accessToken: "..." })
            const mappedData = {
                userData: response.data.data?.user || response.data.data,
                accessToken: response.data.data?.token || response.data.token
            };
            
            dispatch(handleLogin(mappedData));
            console.log(response);
            setButtonStatus(false);
            navigate('/dashboard');
        } catch (err) {
            console.log(err);
            console.log(err.message);
            toast.error(err.response?.data?.message || 'Something went wrong!');
            setButtonStatus(false);
        }
    };
    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors }
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme)
    });
    // const user=useSelector((state)=)
    const loadOptions = async (searchQuery, loadedOptions, { page }) => {
        // const search = searchQuery || ''; // if no search query, send an empty string
        try {
            const response = await dispatch(getUserRoleOptions(user.userData.id)).unwrap();
            return {
                options: response || [],
                hasMore: Math.ceil(response?.totalLength / 10) > page,
                additional: {
                    page: page + 1
                }
            };
        } catch (err) {
            return { options: [] };
        }
    };
    return (
        <div>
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
                        <CardText className="mb-2">Please select role to get started</CardText>
                        <Form className="auth-login-form mt-2" onSubmit={handleSubmit(onSubmit)}>
                            <Row>
                                <Col md="12" sm="12" className="mb-1">
                                    <Label htmlFor="roleId">
                                        Role<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                                    </Label>
                                    <InputGroup>
                                        <Controller
                                            id="roleId"
                                            control={control}
                                            name="roleId"
                                            render={({ field }) => (
                                                <AsyncPaginate
                                                    id="roleId"
                                                    name="roleId"
                                                    classNamePrefix="select"
                                                    loadOptions={loadOptions}
                                                    defaultOptions
                                                    value={field.value}
                                                    getOptionValue={(option) => option.value}
                                                    getOptionLabel={(option) => option.label}
                                                    onChange={field.onChange}
                                                    additional={{ page: 1 }} // Start from page 1
                                                    isSearchable={true}
                                                    placeholder="Select Role"
                                                    debounceTimeout={500}
                                                    theme={selectThemeColors}
                                                    className={classnames('react-select async-select full-width', {
                                                        'is-invalid':
                                                            errors?.roleId?.message ||
                                                            errors?.roleId?.label?.message ||
                                                            errors?.roleId?.value?.message
                                                    })}
                                                />
                                            )}
                                        />
                                        <Button
                                            color="primary"
                                            outline
                                            size="sm"
                                            className="d-flex align-items-center justify-content-center"
                                            onClick={() => {
                                                handleModal();
                                            }}
                                        >
                                            <Plus size={20} />
                                        </Button>
                                    </InputGroup>

                                    {errors && (
                                        <>
                                            {errors && errors?.roleId && (
                                                <span className="validation-error">{errors?.roleId?.message}</span>
                                            )}
                                        </>
                                    )}
                                    {/* {errors && errors.roleId && (
                                <FormFeedback>
                                    {errors.roleId?.message || errors.roleId?.label.message || errors.roleId?.value.message}
                                </FormFeedback>
                            )} */}
                                </Col>
                            </Row>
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

export default SelectRole;
