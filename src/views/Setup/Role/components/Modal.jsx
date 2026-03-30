import { useEffect, useState } from 'react';

// ** Third Party Components
import { X } from 'react-feather';

// ** Reactstrap Imports
import {
    Modal,
    Input,
    Label,
    Button,
    ModalHeader,
    ModalBody,
    Form,
    FormFeedback,
    Row,
    Col,
    Spinner,
    FormGroup,
    InputGroup
} from 'reactstrap';
import { Icon } from '@iconify/react/dist/iconify.js';
// ** Third Party Components
import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

// ** Axios Api
import { createRole, getRole, getRoleOptions, updateRole } from '../store';
import { useDispatch } from 'react-redux';
import { AsyncPaginate } from 'react-select-async-paginate';
import { selectThemeColors } from '@src/utility/Utils';
import classnames from 'classnames';
import axios from '@service/axios';

const RoleModal = ({ open, handleModal, isOption, data, setRoleId }) => {
    console.log(data);

    // dispatch object
    const dispatch = useDispatch();

    // stated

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
    // const CloseBtn = (
    //     <X
    //         className={`${loading ? 'cursor-not-allowed' : 'cursor-pointer'}`}
    //         size={15}
    //         onClick={!loading ? handleModal : null}
    //         style={loading ? { pointerEvents: 'none', opacity: 1 } : {}}
    //     />
    // );

    // Yup validations
    const validationScheme = yup.object().shape({
        name: yup.string().required('Role Name is required.'),
        description: yup.string().max(250, 'Max length 250').required('Description is required.'),
        level: yup.number().required('Level is required').min(1),
        permissionId: yup
            .array()
            .of(
                yup.object().shape({
                    label: yup.string().required('Permission is required.'),
                    value: yup.string().required('Permission is required.')
                })
            )
            .optional()
            .nullable()
    });

    // Hook Form
    const {
        register,
        reset,
        handleSubmit,
        formState: { errors },
        control
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme),
        defaultValues: data
    });
    const onSubmit = async (formData) => {
        // setLoading(true);
        console.log(formData);
        const groupData = {
            name: formData.name,
            description: formData.description,
            isSystemAdmin: formData.isSystemAdmin,
            systemDefault: false,
            level: formData.level,
            isAdmin: formData.isAdmin,
            permissionIds:
                formData.permissionId?.map((dt) => {
                    return dt.value;
                }) || []
        };
        console.log(groupData);
        data?.id
            ? await dispatch(updateRole({ id: data?.id, data: groupData }))
                  .unwrap()
                  .then((res) => {
                      handleModal();
                      setLoading(false); // Stop loading once submission is done
                  })
                  .catch((err) => {
                      setLoading(false);
                  })
            : await dispatch(createRole(groupData))
                  .unwrap()
                  .then((res) => {
                      dispatch(isOption ? getRoleOptions({ search: '', skip: 0, take: 10 }) : getRole());
                      handleModal();
                      setLoading(false);
                      setRoleId(res.id);
                  })
                  .catch((err) => {
                      setLoading(false);
                  });
    };

    const loadOptions = async (searchQuery, loadedOptions, { page }) => {
        const limit = 10;
        const skip = (page - 1) * limit;
        try {
            const response = await axios.get(`/permissionOptions?skip=${skip}&limit=${limit}`);
            return {
                options: response.data.permissions || [],
                hasMore: Math.ceil(response?.data.totalLength / limit) > page,
                additional: {
                    page: page + 1
                }
            };
        } catch (err) {
            return { options: [] };
        }
    };

    // register form fields
    const { ref: refName, ...restName } = register('name');
    const { ref: refDescription, ...restDescription } = register('description');
    const { ref: refLevel, ...restLevel } = register('level');
    const { ref: refIsSystemAdmin, ...restIsSystemAdmin } = register('isSystemAdmin');
    const { ref: refIsAdmin, ...restIsAdmin } = register('isAdmin');
    useEffect(() => {
        reset({ name: data?.name, description: data?.description, ...data });
    }, [data]);

    return (
        <Modal isOpen={open} className="sidebar-md" modalClassName="modal-slide-in" contentClassName="pt-0" backdrop={true}>
            <ModalHeader className="mb-1" toggle={handleModal} close={CloseBtn} tag="div">
                <h5 className="modal-title header-label">
                    <Icon icon="material-symbols:settings-account-box-outline" className="icon-color" width={22} height={22} />
                    &nbsp;
                    {data?.id ? 'Edit Role' : 'Add Role'}
                </h5>
            </ModalHeader>
            <ModalBody className="flex-grow-1">
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Row>
                        <Col md="12" sm="12" className="mb-1">
                            Role Name<span className="label-css">*</span>
                            <Input
                                autoComplete="off"
                                id="name"
                                name="name"
                                type="text"
                                placeholder="e.g. Team Leader"
                                invalid={errors.name && true}
                                {...restName}
                                innerRef={refName}
                            />
                            {errors && errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            Description
                            <Input
                                autoComplete="off"
                                type="textarea"
                                name="description"
                                id="description"
                                rows="3"
                                placeholder="e.g. Manages project timelines and deliverables."
                                maxLength="500"
                                invalid={errors.description && true}
                                {...restDescription}
                                innerRef={refDescription}
                            />
                            {errors && errors.description && <FormFeedback>{errors.description.message}</FormFeedback>}
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            Level
                            <Input
                                autoComplete="off"
                                type="number"
                                name="level"
                                id="level"
                                placeholder="e.g. 1"
                                min="0"
                                invalid={errors.level && true}
                                {...restLevel}
                                innerRef={refLevel}
                            />
                            {errors?.level && <FormFeedback>{errors.level.message}</FormFeedback>}
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <FormGroup check>
                                <Input
                                    type="checkbox"
                                    id="isSystemAdmin"
                                    name="isSystemAdmin"
                                    {...restIsSystemAdmin}
                                    innerRef={refIsSystemAdmin}
                                />
                                <Label check for="isSystemAdmin">
                                    Is System Admin
                                </Label>
                            </FormGroup>
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <FormGroup check>
                                <Input type="checkbox" id="isAdmin" name="isAdmin" {...restIsAdmin} innerRef={refIsAdmin} />
                                <Label check for="isAdmin">
                                    Is Admin
                                </Label>
                            </FormGroup>
                        </Col>
                        {data.id ? null : (
                            <Col md="12" sm="12" className="mb-1">
                                <Label htmlFor="roleId">
                                    Select Right<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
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
                                                        errors?.roleId?.message ||
                                                        errors?.roleId?.label?.message ||
                                                        errors?.roleId?.value?.message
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
                        )}
                    </Row>
                    <div className="d-flex">
                        <Button className="me-1" disabled={loading} color="primary" type="submit">
                            {loading ? (
                                <>
                                    <Spinner color="white" size="sm" />
                                    <span className="ms-50">Submitting</span>
                                </>
                            ) : (
                                'Submit'
                            )}
                        </Button>

                        {!loading && (
                            <>
                                <Button
                                    className="me-1"
                                    outline
                                    color="secondary"
                                    onClick={() => {
                                        reset();
                                    }}
                                >
                                    Reset
                                </Button>
                            </>
                        )}
                        <Button className="me-1" color="secondary" onClick={handleModal} disabled={loading} outline>
                            Cancel
                        </Button>
                    </div>
                </Form>
            </ModalBody>
        </Modal>
    );
};

export default RoleModal;
