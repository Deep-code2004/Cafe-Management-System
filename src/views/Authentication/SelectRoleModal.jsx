import React, { useEffect, useState } from 'react';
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

const SelectRoleModal = ({ setModal }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const user = useSelector((state) => state.auth.userData.userData);
    const { skin } = useSkin();
    const [buttonStatus, setButtonStatus] = useState(false);

    const illustration = skin === 'dark' ? 'login-v2-dark.svg' : 'login-v2.svg',
        source = require(`@src/assets/images/pages/${illustration}`).default;
    // const user = useSelector((state) => state.auth.userData);

    const validationScheme = yup.object().shape({
        roleId: yup
            .object()
            .shape({ label: yup.string().required('Role is required.'), value: yup.string().required('Role is required.') })
            .required('Role is required.')
            .nullable()
    });

    const onSubmit = async (formData) => {
        setButtonStatus(true);
        try {
            const response = await axios.post('/set-current-role', { roleId: formData.roleId.value });
            dispatch(handleLogin(response.data));
            console.log(response);
            setButtonStatus(false);
            setModal(false);
        } catch (err) {
            console.log(err);
            console.log(err.message);
            toast.error(err.response?.data?.message || 'Something went wrong!');
            setButtonStatus(false);
        }
    };
    const {
        handleSubmit,
        reset,
        control,
        formState: { errors }
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme)
    });
    const loadOptions = async (searchQuery, loadedOptions, { page }) => {
        reset({
            roleId: { label: user.Roles[0].Role.name, value: user.Roles[0].Role.value }
            // ? { value: userStore.selectedUser.Role.id, label: userStore.selectedUser.Role.name }
        });
        try {
            const response = await dispatch(getUserRoleOptions(user.id)).unwrap();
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
    // useEffect(() => {}, []);
    return (
        <div>
            <Form className="" onSubmit={handleSubmit(onSubmit)}>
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
                                            errors?.roleId?.message || errors?.roleId?.label?.message || errors?.roleId?.value?.message
                                    })}
                                />
                            )}
                        />
                        {/* <Button
                            color="primary"
                            outline
                            size="sm"
                            className="d-flex align-items-center justify-content-center"
                            onClick={() => {
                                handleModal();
                            }}
                        >
                            <Plus size={20} />
                        </Button> */}
                    </InputGroup>

                    {errors && <>{errors && errors?.roleId && <span className="validation-error">{errors?.roleId?.message}</span>}</>}
                </Col>
                <Row>
                    <Col md="12">
                        <Button type="submit" disabled={buttonStatus} color="primary" block>
                            continue
                        </Button>
                    </Col>
                </Row>
            </Form>
        </div>
    );
};

export default SelectRoleModal;
