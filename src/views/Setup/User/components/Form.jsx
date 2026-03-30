import { useEffect, useState } from 'react';
import InputPasswordToggle from '@components/input-password-toggle';

// ** React Router Dom
import { useNavigate, useParams } from 'react-router-dom';

// ** Reactstrap Imports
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
    InputGroup
} from 'reactstrap';

import { Icon } from '@iconify/react/dist/iconify.js';
// ** Third Party Components
import Select from 'react-select';
import classnames from 'classnames';
import { selectThemeColors } from '@utils';
import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import { createUser, updateUser, getUserById } from '../store';
import { useDispatch, useSelector } from 'react-redux';
import { getRoleOptions } from '../../Role/store';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { useRef } from 'react';

import { isPossiblePhoneNumber, isValidPhoneNumber, parsePhoneNumberFromString } from 'libphonenumber-js';
import { number } from 'prop-types';
import { Plus } from 'react-feather';
import RoleModal from '../../Role/components/Modal';
import { AsyncPaginate } from 'react-select-async-paginate';

const UserForm = () => {
    // ** navigate object
    const navigate = useNavigate();

    // Dispatch object
    const dispatch = useDispatch();
    const phoneInputRef = useRef(null);
    const [modal, setModal] = useState(false);
    const [roleData, setRoleData] = useState({});
    // ** redux stores
    const userStore = useSelector((state) => state.users);
    const roleStore = useSelector((state) => state.roles.options);

    // ** useparems
    const { id } = useParams();
    const [roleId, setRoleId] = useState(null);
    const [selectedMobileCountry, setSelectedMobileCountry] = useState();

    const [loading, setLoading] = useState(false);

    const [countryDropdown, setCountryDropdown] = useState();
    const validationScheme = yup.object().shape({
        firstName: yup.string().required('First Name is required.').nullable(),
        lastName: yup.string().required('Last Name is required.').nullable(),

        phoneNumber: yup
            .string()
            .test('isRequired', 'Mobile Number is required.', (value) => {
                return !!value && value.length > 2;
            })
            .test('isValidMobile', 'Mobile Number is invalid.', (value) => {
                if (!value) return true;

                let countryCode = selectedMobileCountry;
                const phoneNumber = parsePhoneNumberFromString(value, countryCode);

                if (countryCode === 'IN') {
                    const trimmedValue = value.slice(-10); // Get last 10 digits

                    if (!/^[6789]\d{9}$/.test(trimmedValue)) {
                        return new yup.ValidationError('Mobile Number is invalid.', value, 'phoneNumber');
                    }
                }

                return phoneNumber ? phoneNumber.isValid() : false;
            })
            .test('isValidMobile1', 'Mobile Number is invalid.', (value) => {
                return value ? value.length === 12 : true;
            })
            .nullable(),
        gender: yup.string().required('Gender is required.').typeError('Gender is required.'),
        addressLine1: yup.string().typeError('Address must be a string.').nullable().optional(),
        addressLine2: yup.string().typeError('Address must be a string.').nullable().optional(),
        email: yup.string().required('Email is required.').email('Must be a valid email.').nullable(),
        password: id
            ? ''
            : yup
                  .string()
                  .required('Password is required.')
                  .min(8, 'Password must be at least 8 characters')
                  .matches(
                      '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[!@#$&*~]).{8,}$',
                      'Must contain at least one number, uppercase, lowercase and special character'
                  ),
        confirmPassword: id
            ? ''
            : yup
                  .string()
                  .required('Confirm Password is required.')
                  .oneOf([yup.ref('password'), null], 'Password and Confirm Password must match')
                  .min(8, 'Confirm Password must be at least 8 characters')
                  .matches(
                      '^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[!@#$&*~]).{8,}$',
                      'Must contain at least one number, uppercase, lowercase and special character'
                  )
        // roleId: yup
        //     .object()
        //     .shape({ label: yup.string().required('Role is required.'), value: yup.string().required('Role is required.') })
        //     .required('Role is required.')
        // .nullable()
    });

    // ** get user data by id api
    const getSelectedUser = async (id) => {
        dispatch(getUserById(id));
    };

    // ** Get All Roles in Dropdown
    const getAllRoles = async () => {
        dispatch(getRoleOptions());
    };

    const handleModal = (data) => {
        if (data) {
            setRoleData(data);
        } else {
            setRoleData({});
        }
        setModal(!modal);
    };

    // ** Hook Form
    const {
        register,
        reset,
        handleSubmit,
        control,
        setError,
        setValue,
        getValues,
        clearErrors,
        watch,
        formState: { errors }
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme)
    });

    const handlePhoneChange = (value, data, event, field) => {
        const currentDialCode = data?.dialCode;
        const inputValue = String(event.target.value || '').replace(/\s+/g, '');

        if (currentDialCode && !inputValue.startsWith(`+${currentDialCode}`)) {
            setValue('phoneNumber', `+${currentDialCode}`);
        } else {
            field.onChange(value);
        }
    };

    // ** Submit Function
    const validatePhoneNumber = (value, country) => {
        if (!value || !country) return false;

        setCountryDropdown(country);

        const phoneNumber = isValidPhoneNumber(value, country.iso2.toUpperCase());
        return phoneNumber === true;
    };

    const onSubmit = async (formData) => {
        console.log(formData);
        setLoading(true);
        const userData = {
            firstName: formData?.firstName ? formData?.firstName : null,
            lastName: formData?.lastName ? formData?.lastName : null,
            phoneNumber: formData?.phoneNumber,
            gender: formData?.gender || null,
            addressLine1: formData?.addressLine1 ? formData?.addressLine1 : null,
            addressLine2: formData?.addressLine2 ? formData?.addressLine2 : null,
            email: formData?.email ? formData?.email : null,
            password: formData?.password ? formData?.password : null,
            role: formData?.roleId?.map((r) => {
                return r.value;
            })
        };

        id
            ? await dispatch(updateUser({ id: id, data: userData }))
                  .unwrap()
                  .then((res) => {
                      navigate('/setup/user');
                  })
                  .catch((err) => {
                      setLoading(false);
                  })
            : await dispatch(createUser(userData))
                  .unwrap()
                  .then((res) => {
                      navigate('/setup/user');
                  })
                  .catch((err) => {
                      setLoading(false);
                  });

        console.log(userData);
    };
    const loadOptions = async (searchQuery, loadedOptions, { page }) => {
        // const search = searchQuery || ''; // if no search query, send an empty string
        const data = {
            ...(searchQuery && { search: searchQuery }),
            skip: page ? (page - 1) * 10 : 0,
            take: 10
        };
        try {
            const response = await dispatch(getRoleOptions(data)).unwrap();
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

    // const roleLoadOptions = loadOptions(getRoleOptions, dispatch);

    // register form fields
    const { ref: refFirstName, ...restFirstName } = register('firstName');
    const { ref: refLastName, ...restLastName } = register('lastName');
    const { ref: refMobile, ...restMobile } = register('phoneNumber');
    const { ref: refGender, ...restGender } = register('gender');
    const { ref: refAdressLine1, ...restAdressLine1 } = register('addressLine1');
    const { ref: refAdressLine2, ...restAdressLine2 } = register('addressLine2');
    const { ref: refEmail, ...restEmail } = register('email');
    const { ref: refPassword, ...restPassword } = register('password');
    const { ref: refConfirmPassword, ...restConfirmPassword } = register('confirmPassword');

    useEffect(() => {
        // console.log(userStore.selectedUser);

        if (userStore.selectedUser) {
            reset({
                firstName: userStore.selectedUser?.firstName ? userStore.selectedUser?.firstName : null,
                lastName: userStore.selectedUser?.lastName ? userStore.selectedUser?.lastName : null,
                phoneNumber: userStore.selectedUser?.phoneNumber,
                gender: userStore?.selectedUser?.gender ? String(userStore?.selectedUser?.gender) : null,
                addressLine1: userStore?.selectedUser?.addressLine1 ? userStore?.selectedUser?.addressLine1 : null,
                addressLine2: userStore?.selectedUser?.addressLine2 ? userStore?.selectedUser?.addressLine2 : null,
                email: userStore.selectedUser?.email ? userStore.selectedUser?.email : null,
                roleId: userStore.selectedUser?.Roles?.map((role) => {
                    return { value: role.Role.id, label: role.Role.name };
                })
                // ? { value: userStore.selectedUser.Role.id, label: userStore.selectedUser.Role.name }
            });
            if (userStore.selectedUser?.phoneNumber) {
                const phoneNumber = parsePhoneNumberFromString(userStore.selectedUser?.phoneNumber, 'IN');

                if (phoneNumber) {
                    setSelectedMobileCountry(phoneNumber.country);
                }
            }
        }
    }, [userStore.selectedUser]);

    useEffect(() => {
        getAllRoles();

        if (id) {
            getSelectedUser(id);
        }
    }, []);
    useEffect(() => {
        if (roleId !== null) {
            const selectedRole = roleStore?.find((item) => item.value == roleId);
            if (selectedRole) {
                reset({
                    roleId: { value: selectedRole.value, label: selectedRole.label }
                });
            }
        }
    }, [roleStore, roleId]);
    useEffect(() => {
        // console.log("he");

        watch();
    }, []);
    return (
        <Card>
            <CardHeader style={{ marginBottom: -10, paddingBottom: 10, borderBottom: '1px solid #ddd' }}>
                <CardTitle tag="h4" className="d-flex align-items-center header-label">
                    <Icon icon="tdesign:user-add" className="icon-color" width={23} height={23} />
                    &nbsp;
                    <span className="margin-3">{id ? 'Edit User' : 'Add User'}</span>
                </CardTitle>
            </CardHeader>

            <Form onSubmit={handleSubmit(onSubmit)}>
                <CardBody className="col-md-12 col-xs-12">
                    <Row>
                        <Col md="4" sm="12" className="mb-1">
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
                                            isMulti={true}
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
                                <>{errors && errors?.roleId && <span className="validation-error">{errors?.roleId?.message}</span>}</>
                            )}
                            {/* {errors && errors.roleId && (
                                <FormFeedback>
                                    {errors.roleId?.message || errors.roleId?.label.message || errors.roleId?.value.message}
                                </FormFeedback>
                            )} */}
                        </Col>

                        <Col md="4" sm="12" className="mb-1">
                            <Label>
                                First Name<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                            </Label>
                            <Input
                                id="firstName"
                                name="firstName"
                                type="text"
                                placeholder="e.g. John"
                                invalid={errors.firstName && true}
                                {...restFirstName}
                                innerRef={refFirstName}
                                autoComplete="off"
                            />
                            {errors && errors.firstName && <FormFeedback>{errors.firstName.message}</FormFeedback>}
                        </Col>
                        <Col md="4" sm="12" className="mb-1">
                            <Label>
                                Last Name<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                            </Label>
                            <Input
                                autoComplete="off"
                                id="lastName"
                                name="lastName"
                                type="text"
                                placeholder="e.g. Miller"
                                invalid={errors.lastName && true}
                                {...restLastName}
                                innerRef={refLastName}
                            />
                            {errors && errors.lastName && <FormFeedback>{errors.lastName.message}</FormFeedback>}
                        </Col>
                        <Col md="4" sm="12" className="mb-1">
                            <Label>
                                Email
                                <span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                            </Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                placeholder="e.g. user@example.com"
                                invalid={errors.email && true}
                                {...restEmail}
                                innerRef={refEmail}
                            />
                            {errors && errors.email && <FormFeedback>{errors.email.message}</FormFeedback>}
                        </Col>

                        <Col md="4" sm="12" className="mb-1">
                            <div style={{ marginBottom: '0.2857rem', fontSize: '1rem', color: '#0a0a0a' }}>
                                Mobile<span className="label-css">*</span>
                            </div>

                            <div className="w-100 flag-border dropdown flag-dropdown-open">
                                <Controller
                                    id="phoneNumber"
                                    control={control}
                                    name="phoneNumber"
                                    render={({ field }) => (
                                        <PhoneInput
                                            {...field}
                                            ref={phoneInputRef}
                                            country={'in'}
                                            enableSearch={true}
                                            autoFormat={true}
                                            autoFocus={true}
                                            countryCodeEditable={false}
                                            placeholder="e.g. 0000000000"
                                            className="flag-style  "
                                            inputProps={{
                                                name: 'phoneNumber',
                                                id: 'phoneNumber',
                                                required: true,

                                                maxLength: 15,
                                                className: `form-control phoneInput ${errors.phoneNumber ? 'is-invalid' : ''}`,
                                                style: {
                                                    width: '100%',
                                                    height: 'calc(1.5em + .75rem + 8px)',
                                                    paddingLeft: '60px'
                                                }
                                            }}
                                            onChange={(value, data, event) => {
                                                setSelectedMobileCountry(data?.countryCode?.toUpperCase());
                                                handlePhoneChange(value, data, event, field);
                                            }}
                                            isValid={validatePhoneNumber}
                                        />
                                    )}
                                />

                                {errors && errors.phoneNumber && <div className="validation-error">{errors.phoneNumber.message}</div>}
                            </div>
                        </Col>
                        <Col md="4" sm="12" className="mb-1">
                            <Label>
                                Gender<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                            </Label>
                            <div style={{ marginTop: '10px', display: 'flex', gap: '18px' }}>
                                <Label check>
                                    <Input
                                        type="radio"
                                        name="gender"
                                        value="1"
                                        invalid={errors.gender && true}
                                        {...restGender}
                                        innerRef={refGender}
                                    />
                                    <span style={{ marginLeft: '7px' }}>Male</span>
                                </Label>

                                <Label check>
                                    <Input
                                        type="radio"
                                        name="gender"
                                        value="2"
                                        invalid={errors.gender && true}
                                        {...restGender}
                                        innerRef={refGender}
                                    />
                                    <span style={{ marginLeft: '7px' }}>Female</span>
                                </Label>

                                <Label check>
                                    <Input
                                        type="radio"
                                        name="gender"
                                        value="3"
                                        invalid={errors.gender && true}
                                        {...restGender}
                                        innerRef={refGender}
                                    />
                                    <span style={{ marginLeft: '7px' }}>Other</span>
                                </Label>

                                {/* {errors.gender && <FormFeedback>{errors.gender.message}</FormFeedback>} */}
                            </div>
                            {errors && (
                                <>{errors && errors?.gender && <span className="validation-error">{errors?.gender?.message}</span>}</>
                            )}
                        </Col>

                        {window.location.href.endsWith('add') && (
                            <Col md="6" sm="12" className="mb-1">
                                <Label className="form-label" for="login-password">
                                    Password<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                                </Label>
                                <InputPasswordToggle
                                    style={{ zIndex: '0' }}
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
                            </Col>
                        )}
                        {window.location.href.endsWith('add') && (
                            <Col md="6" sm="12" className="mb-2">
                                <Label className="form-label" for="login-password">
                                    Confirm Password<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                                </Label>

                                <InputPasswordToggle
                                    className="input-group-merge"
                                    htmlFor="merge-password"
                                    invalid={errors.confirmPassword && true}
                                    {...restConfirmPassword}
                                    innerRef={refConfirmPassword}
                                    onPaste={(e) => e.preventDefault()}
                                    onCopy={(e) => e.preventDefault()}
                                    onCut={(e) => e.preventDefault()}
                                />
                                {errors && errors.confirmPassword && <FormFeedback>{errors.confirmPassword.message}</FormFeedback>}
                            </Col>
                        )}

                        <Col md="6" sm="12" className="mb-1">
                            <Label for="addressLine1">Address 1</Label>
                            <Input
                                type="textarea"
                                name="addressLine1"
                                id="addressLine1"
                                rows="3"
                                placeholder="e.g. 3500 W 5th St."
                                invalid={errors.addressLine1 && true}
                                {...restAdressLine1}
                                innerRef={refAdressLine1}
                            />

                            {errors && errors.addressLine1 && <FormFeedback>{errors.addressLine1.message}</FormFeedback>}
                        </Col>
                        <Col md="6" sm="12" className="mb-1">
                            <Label for="addressLine2">Address 2</Label>
                            <Input
                                type="textarea"
                                name="addressLine2"
                                id="addressLine2"
                                rows="3"
                                placeholder="e.g. Near Central Park"
                                invalid={errors.addressLine2 && true}
                                {...restAdressLine2}
                                innerRef={refAdressLine2}
                            />

                            {errors && errors.addressLine2 && <FormFeedback>{errors.addressLine2.message}</FormFeedback>}
                        </Col>
                    </Row>
                </CardBody>

                <CardFooter>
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

                    <Button
                        className="me-1"
                        outline
                        color="secondary"
                        onClick={() => {
                            reset();
                            if (!id) {
                                // setValue(null);
                                setValue('phoneNumber', '+91');
                            }

                            if (phoneInputRef.current) {
                                phoneInputRef.current.state.formattedValue = '+91';
                            }
                        }}
                        disabled={loading}
                    >
                        Reset
                    </Button>

                    <Button
                        color="secondary"
                        onClick={(e) => {
                            e.preventDefault();
                            navigate('/setup/user');
                        }}
                        outline
                        disabled={loading}
                    >
                        Cancel
                    </Button>
                </CardFooter>
            </Form>
            <RoleModal open={modal} handleModal={handleModal} data={roleData} isOption={true} setRoleId={setRoleId} />
        </Card>
    );
};

export default UserForm;
