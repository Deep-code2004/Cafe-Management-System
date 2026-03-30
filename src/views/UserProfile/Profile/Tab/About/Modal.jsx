import React, { useEffect, useState } from 'react';

// ** Reactstrap Imports
import { Modal, Input, Label, Button, ModalHeader, ModalBody, Form, FormFeedback, Row, Col, ModalFooter, Spinner } from 'reactstrap';
import { X } from 'react-feather';
// ** Third Party Components
import * as yup from 'yup';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import Flatpickr from 'react-flatpickr';
import '@styles/react/libs/flatpickr/flatpickr.scss';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { Icon } from '@iconify/react';
import classNames from 'classnames';
import { updateProfile } from '../../store/index';
import { changeUserData } from '../../../../../redux/authentication';

const ProfileModal = ({ open, handleModal }) => {
    // dispatch object
    const dispatch = useDispatch();
    const [loading, setLoading] = useState(false);
    const CloseBtn = (
        <X
            className={`btn-close ${loading ? 'cursor-not-allowed loader-disabled-btn' : 'cursor-pointer'}`}
            size={15}
            onClick={!loading ? handleModal : null}
        />
    );
    // const CloseBtn = (
    //     <X
    //         className={`btn-close ${loading ? 'cursor-not-allowed' : 'cursor-pointer'}`}
    //         size={15}
    //         onClick={!loading ? handleModal : null}
    //         style={loading ? { pointerEvents: 'none', opacity: 1 } : {}}
    //     />
    // );

    // stated

    const profile = useSelector((state) => state.profile.profile);

    // Yup validations
    const validationScheme = yup.object().shape({
        firstName: yup.string().required('First Name is required.').typeError('First Name must be string.').nullable(),
        lastName: yup.string().required('Last Name is required.').typeError('Last Name must be string.').nullable(),
        gender: yup.string().required('Gender is required.').typeError('Gender is required.'),
        dob: yup.date().required('DOB is required.').typeError('Invalid date format.').nullable(),
        mobile: yup
            .number()
            .required('Mobile is required.')
            .typeError('Mobile is required.')
            .test('len', 'Number must be 10 digit', (val) => {
                if (val.toString().length == 10) {
                    return true;
                } else {
                    return false;
                }
            })
            .nullable(),
        addressLine1: yup.string().typeError('Address must be a string.').nullable().optional(),
        addressLine2: yup.string().typeError('Address must be a string.').nullable().optional()
    });

    // Hook Form
    const {
        register,
        reset,
        control,
        handleSubmit,
        formState: { isDirty, errors }
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme)
    });

    // Submit Function
    const onSubmit = async (formData) => {
        setLoading(true);
        const groupData = {
            firstName: formData?.firstName,
            lastName: formData?.lastName,
            gender: formData?.gender,
            dob: formData?.dob ? formData?.dob : null,
            mobile: formData?.mobile,
            addressLine1: formData?.addressLine1,
            addressLine2: formData?.addressLine2
        };

        if (!isDirty) {
            toast.warning('No changes occurred');
            setLoading(false);
            return;
        } else {
            await dispatch(updateProfile(groupData))
                .unwrap()
                .then((res) => {
                    handleModal();
                    setLoading(false);
                    dispatch(changeUserData(res));
                })
                .catch((err) => {
                    setLoading(false);
                });
        }
    };

    // register form fields
    const { ref: refFirstName, ...restFirstName } = register('firstName');
    const { ref: refLastName, ...restLastName } = register('lastName');
    const { ref: refGender, ...restGender } = register('gender');
    const { ref: refMobile, ...restMobile } = register('mobile');
    const { ref: refAdressLine1, ...restAdressLine1 } = register('addressLine1');
    const { ref: refAdressLine2, ...restAdressLine2 } = register('addressLine2');

    useEffect(() => {
        if (open == true && profile?.id) {
            reset({
                firstName: profile?.firstName,
                lastName: profile?.lastName,
                gender: profile?.gender,
                dob: profile?.dob ? profile?.dob : null,
                mobile: profile?.mobile,
                addressLine1: profile?.addressLine1,
                addressLine2: profile?.addressLine2
            });
        }
    }, [profile, open]);

    return (
        <Modal isOpen={open} className="modal-dialog-centered">
            <Form autoComplete="off" onSubmit={handleSubmit(onSubmit)}>
                <ModalHeader className="mb-1" close={CloseBtn} toggle={handleModal} tag="div">
                    <h5 className="modal-title d-flex align-items-center mb-0">
                        <Icon icon="iconamoon:profile-fill" className="icon-color" width="22" height="22" />
                        &nbsp;&nbsp; <span className="margin-3"> Edit Profile</span>
                    </h5>
                </ModalHeader>
                <ModalBody className="flex-grow-1">
                    <Row>
                        <Col md="12" sm="12" className="mb-1">
                            <Label>
                                First Name<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                            </Label>
                            <Input
                                id="firstName"
                                name="firstName"
                                type="text"
                                placeholder="First Name"
                                invalid={errors.firstName && true}
                                {...restFirstName}
                                innerRef={refFirstName}
                            />
                            {errors && errors.firstName && <FormFeedback>{errors.firstName.message}</FormFeedback>}
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <Label>
                                Last Name<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                            </Label>
                            <Input
                                id="lastName"
                                name="lastName"
                                type="text"
                                placeholder="First Name"
                                invalid={errors.lastName && true}
                                {...restLastName}
                                innerRef={refLastName}
                            />
                            {errors && errors.lastName && <FormFeedback>{errors.lastName.message}</FormFeedback>}
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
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

                                {errors.gender && <FormFeedback>{errors.gender.message}</FormFeedback>}
                            </div>
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <Label>
                                Birth Date<span className="text-danger">*</span>
                            </Label>
                            <Controller
                                id="dob"
                                name="dob"
                                control={control}
                                render={({ field: { value, onChange } }) => (
                                    <Flatpickr
                                        className={classNames('form-control flatpickr-input', {
                                            'is-invalid': errors?.dob && errors?.dob?.message
                                        })}
                                        options={{ dateFormat: 'd-m-Y', position: 'auto' }}
                                        placeholder="Date of Birth"
                                        value={value}
                                        onChange={onChange}
                                    />
                                )}
                            />
                            {errors && errors?.dob && <FormFeedback>{errors?.dob?.message}</FormFeedback>}
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <Label>
                                Mobile No<span style={{ color: 'red', fontSize: 'larger' }}>*</span>
                            </Label>
                            <Input
                                id="mobile"
                                name="mobile"
                                type="tel"
                                maxLength={10}
                                placeholder="Mobile"
                                invalid={errors.mobile && true}
                                {...restMobile}
                                innerRef={refMobile}
                            />
                            {errors && errors.mobile && <FormFeedback>{errors.mobile.message}</FormFeedback>}
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <Label for="addressLine1">Address 1</Label>
                            <Input
                                type="textarea"
                                name="addressLine1"
                                id="addressLine1"
                                rows="3"
                                placeholder="Address 1"
                                invalid={errors.addressLine1 && true}
                                {...restAdressLine1}
                                innerRef={refAdressLine1}
                            />

                            {errors && errors.addressLine1 && <FormFeedback>{errors.addressLine1.message}</FormFeedback>}
                        </Col>
                        <Col md="12" sm="12" className="mb-1">
                            <Label for="addressLine2">Address 2</Label>
                            <Input
                                type="textarea"
                                name="addressLine2"
                                id="addressLine2"
                                rows="3"
                                placeholder="Address 2"
                                invalid={errors.addressLine2 && true}
                                {...restAdressLine2}
                                innerRef={refAdressLine2}
                            />

                            {errors && errors.addressLine2 && <FormFeedback>{errors.addressLine2.message}</FormFeedback>}
                        </Col>
                    </Row>
                </ModalBody>
                <ModalFooter className="d-flex">
                    <Button disabled={loading} color="primary" type="submit">
                        {loading ? (
                            <>
                                <Spinner color="white" size="sm" />
                                <span className="ms-50">Submitting</span>
                            </>
                        ) : (
                            'Submit'
                        )}
                        {/* {loading && <Spinner color="white" size="sm" />}
                        <span className={loading ? 'ms-50' : ''}>Submit</span> */}
                    </Button>
                    <Button
                        outline
                        color="primary"
                        onClick={() => {
                            reset();
                        }}
                        disabled={loading}
                    >
                        Reset
                    </Button>

                    <Button color="primary" onClick={handleModal} outline disabled={loading}>
                        Cancel
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
};

export default ProfileModal;
