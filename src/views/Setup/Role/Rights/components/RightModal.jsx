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
    CardText,
    Modal,
    ModalBody,
    ModalHeader,
    ModalFooter
} from 'reactstrap';
import { selectThemeColors } from '@utils';
import classnames from 'classnames';
import { Key, Link } from 'react-feather';
import themeConfig from '@configs/themeConfig';
import { handleImageError } from '@utils';
import { useSkin } from '@hooks/useSkin';
import axios from '@src/service/axios';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { Plus, X } from 'react-feather';
import { AsyncPaginate } from 'react-select-async-paginate';
import { useDispatch, useSelector } from 'react-redux';
import { handleLogin } from '@src/redux/authentication';
import { getRoleRightsOptions, updateRoleRights } from '../store';
import { Icon } from '@iconify/react/dist/iconify.js';
import toast from 'react-hot-toast';

const RightModal = ({ open, handleModal, isOption, data, setRoleId, setModal }) => {
    // console.log('this is role id', roleId);
    const roleId = useSelector((state) => state.rolePermisson.selectedRole.id);

    // dispatch object
    const dispatch = useDispatch();

    // stated

    const [buttonStatus, setButtonStatus] = useState(false);
    const [loading, setLoading] = useState(false);

    // Custom close btn
    const CloseBtn = (
        <X
            style={{ height: '1.5rem', width: '1.5rem', backgroundColor: 'transparent' }}
            className={`btn-close ${loading ? 'cursor-not-allowed loader-disabled-btn' : 'cursor-pointer'}`}
            size={15}
            onClick={!loading ? handleModal : null}
        />
    );
    const validationScheme = yup.object().shape({
        permissionId: yup
            .array()
            .of(
                yup.object().shape({
                    label: yup.string().required('Permission is required.'),
                    value: yup.string().required('Permission is required.')
                })
            )
            .min(1, 'At least one permission is required.')
            .required('Permission is required.')
            .nullable()
    });

    const {
        handleSubmit,
        reset,
        control,
        formState: { errors },
        getValues
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme)
    });

    const onSubmit = async (formData) => {
        setButtonStatus(true);
        setLoading(true);
        try {
            console.log(formData);
            
            // The backend curl expects the array in the format: "permissionId": [ { "value": "uuid" }, "uuid" ]
            // We map the react-select array (which has {label, value} objects) to just { value: id }
            const formattedPermissions = formData.permissionId ? formData.permissionId.map(item => ({ value: item.value })) : [];

            await dispatch(updateRoleRights({ id: roleId, permissionId: { permissionId: formattedPermissions } }))
                .unwrap()
                .then((res) => {
                    setLoading(false);
                    setButtonStatus(false);
                    handleModal();
                    reset();
                })
                .catch((err) => {});
        } catch (err) {
            console.log(err);
            console.log(err.message);
            toast.error(err.response?.data?.message || 'Something went wrong!');
            setButtonStatus(false);
        }
    };

    const loadOptions = async (searchQuery, loadedOptions, { page }) => {
        try {
            console.log('load options');
            // The unwrap returns the API payload: { message: "...", data: [ { value, label } ] }
            const response = await dispatch(getRoleRightsOptions({ roleId, searchQuery })).unwrap();

            // Filter options dynamically on frontend if necessary since the API returned all options
            let options = response.data || [];
            if (searchQuery) {
                options = options.filter(opt => opt.label.toLowerCase().includes(searchQuery.toLowerCase()));
            }

            return {
                options: options,
                hasMore: false,
                additional: {
                    page: page
                }
            };
        } catch (err) {
            return { options: [] };
        }
    };

    document.body.addEventListener('keyup', (e) => {
        if (e.key == 'Escape') {
            setModal(false);
        }
    });

    return (
        <Modal isOpen={open} className="sidebar-md" centered={true} contentClassName="pt-0">
            <ModalHeader className="mb-1" toggle={handleModal} close={CloseBtn} tag="div">
                <h5 className="modal-title header-label">
                    <Icon icon="material-symbols:settings-account-box-outline" className="icon-color" width={22} height={22} />
                    &nbsp;
                    {data?.id ? 'Edit Right' : 'Add Right'}
                </h5>
            </ModalHeader>
            <ModalBody className="flex-grow-1">
                <Form className="" onSubmit={handleSubmit(onSubmit)}>
                    <Col md="12" sm="12" className="mb-1">
                        <Label htmlFor="roleId">
                            Right<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                        </Label>
                        <InputGroup>
                            <Controller
                                id="permissionId"
                                control={control}
                                name="permissionId"
                                render={({ field }) => (
                                    <AsyncPaginate
                                        id="permissionId"
                                        name="permissionId"
                                        classNamePrefix="select"
                                        loadOptions={loadOptions}
                                        // defaultOptions
                                        isMulti={true}
                                        value={field.value}
                                        getOptionValue={(option) => option.value}
                                        getOptionLabel={(option) => option.label}
                                        onChange={field.onChange}
                                        additional={{ page: 1 }} // Start from page
                                        isSearchable={true}
                                        placeholder="Select Right"
                                        debounceTimeout={500}
                                        theme={selectThemeColors}
                                        className={classnames('react-select async-select full-width', {
                                            'is-invalid':
                                                errors?.roleId?.message || errors?.roleId?.label?.message || errors?.roleId?.value?.message
                                        })}
                                    />
                                )}
                            />
                        </InputGroup>

                        {errors && (
                            <>
                                {errors && errors?.permissionId && (
                                    <span className="validation-error">{errors?.permissionId?.message}</span>
                                )}
                            </>
                        )}
                    </Col>
                    <Row>
                        <Col md="12">
                            <Button type="submit" color="primary" block>
                                continue
                            </Button>
                        </Col>
                    </Row>
                </Form>
            </ModalBody>
        </Modal>
    );
};

export default RightModal;
