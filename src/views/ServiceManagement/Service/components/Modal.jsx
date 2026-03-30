import { useEffect, useState } from 'react';

// ** Third Party Components
import { X } from 'react-feather';

// ** Reactstrap Imports
import {
    Modal,
    Input,
    Button,
    ModalHeader,
    ModalBody,
    Form,
    FormFeedback,
    Row,
    Col,
    Spinner,
    Label,
} from 'reactstrap';
import { Icon } from '@iconify/react/dist/iconify.js';

// ** Third Party Components
import * as yup from 'yup';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Select from 'react-select';

// ** Axios Api
import { createService, updateService } from '../store';
import { useDispatch } from 'react-redux';

const ServiceModal = ({ open, handleModal, data, services, categories }) => {

    // dispatch object
    const dispatch = useDispatch();

    // stated
    const [loading, setLoading] = useState(false);

    const categoryOptions = categories
        .filter(c => c.parentCategoryId !== null) // Only allow assigning to sub-categories
        .map(c => ({ value: c.id, label: c.name }));
    const serviceOptions = services
        .filter(s => s.id !== data?.id) // Prevent self-assignment
        .map(s => ({ value: s.id, label: s.name }));

    // Custom close btn
    const CloseBtn = (
        <X
            style={{ height: '1.5rem', width: '1.5rem', backgroundColor: 'transparent' }}
            className={`btn-close ${loading ? 'cursor-not-allowed loader-disabled-btn' : 'cursor-pointer'}`}
            size={15}
            onClick={!loading ? handleModal : null}
        />
    );

    // Yup validations
    const validationScheme = yup.object().shape({
        name: yup.string().required('Service Name is required.'),
        categoryId: yup.mixed().required('Category is required.'),
        description: yup.string().optional(),
        basePrice: yup.number().typeError('Must be a number').required('Base Price is required'),
        priceType: yup.string().required('Price Type is required'),
        estimatedDurationMinutes: yup.number().typeError('Must be a number').required('Duration is required'),
        isActive: yup.boolean().required(),
        parentServiceId: yup.mixed().nullable(),
    });

    const defaultVals = {
        name: data?.name || '',
        description: data?.description || '',
        basePrice: data?.basePrice || 0,
        priceType: data?.priceType || 'fixed',
        estimatedDurationMinutes: data?.estimatedDurationMinutes || 60,
        isActive: data?.isActive !== undefined ? data.isActive : true,
        categoryId: data?.categoryId || '',
        parentServiceId: data?.parentServiceId || null
    };

    // Hook Form
    const {
        register,
        reset,
        handleSubmit,
        control,
        formState: { errors }
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme),
        defaultValues: defaultVals
    });

    const onSubmit = async (formData) => {
        setLoading(true);

        const catId = typeof formData.categoryId === 'object' && formData.categoryId !== null 
            ? formData.categoryId.value 
            : formData.categoryId;
            
        const parentId = typeof formData.parentServiceId === 'object' && formData.parentServiceId !== null 
            ? formData.parentServiceId.value 
            : (formData.parentServiceId || null);

        if (data?.id) {
            // Edit: Only send fields that were actually changed
            const submitData = {};
            if (formData.name !== defaultVals.name) submitData.name = formData.name;
            if (formData.description !== defaultVals.description) submitData.description = formData.description;
            if (Number(formData.basePrice) !== Number(defaultVals.basePrice)) submitData.basePrice = Number(formData.basePrice);
            if (formData.priceType !== defaultVals.priceType) submitData.priceType = formData.priceType;
            if (Number(formData.estimatedDurationMinutes) !== Number(defaultVals.estimatedDurationMinutes)) submitData.estimatedDurationMinutes = Number(formData.estimatedDurationMinutes);
            if (formData.isActive !== defaultVals.isActive) submitData.isActive = formData.isActive;
            if (catId !== defaultVals.categoryId) submitData.categoryId = catId;
            if (parentId !== defaultVals.parentServiceId) submitData.parentServiceId = parentId;

            // If no fields changed, just close modal
            if (Object.keys(submitData).length === 0) {
                setLoading(false);
                handleModal();
                return;
            }

            try {
                await dispatch(updateService({ id: data?.id, data: submitData })).unwrap();
                handleModal();
                setLoading(false);
            } catch (err) {
                setLoading(false);
            }
        } else {
            // Create: Send all mapped fields
            const submitData = {
                ...formData,
                categoryId: catId,
                parentServiceId: parentId
            };
            try {
                await dispatch(createService(submitData)).unwrap();
                handleModal();
                setLoading(false);
            } catch (err) {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        let catId = data?.categoryId || null;
        let pId = data?.parentServiceId || null;
        
        let selectCatFormat = null;
        if (catId) {
            // Find in all categories in case it's a root category that needs to be displayed but not re-selectable
            const found = categories.find(c => c.id === catId);
            if (found) selectCatFormat = { value: found.id, label: found.name };
        }

        let selectParentFormat = null;
        if (pId) {
            const found = serviceOptions.find(o => o.value === pId);
            if (found) selectParentFormat = found;
        }

        reset({ 
            ...defaultVals,
            categoryId: selectCatFormat,
            parentServiceId: selectParentFormat 
        });
    }, [data, reset]);

    return (
        <Modal isOpen={open} className="sidebar-md" modalClassName="modal-slide-in" contentClassName="pt-0" backdrop={true}>
            <ModalHeader className="mb-1" toggle={handleModal} close={CloseBtn} tag="div">
                <h5 className="modal-title header-label">
                    <Icon icon="carbon:service-desk" className="icon-color" width={22} height={22} />
                    &nbsp;
                    {data?.id ? 'Edit Service' : (data?.parentServiceId ? 'Add Child Service' : 'Add Service')}
                </h5>
            </ModalHeader>
            <ModalBody className="flex-grow-1">
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Row>
                        <Col md="12" sm="12" className="mb-1">
                            Service Name<span className="label-css">*</span>
                            <Input
                                autoComplete="off"
                                id="name"
                                type="text"
                                placeholder="e.g. Standard Bathroom Cleaning"
                                invalid={errors.name && true}
                            {...(() => {
                                const { ref, ...rest } = register('name');
                                return {
                                    ...rest,
                                    innerRef: ref
                                };
                            })()}
                        />
                        {errors && errors.name && <FormFeedback>{errors.name.message}</FormFeedback>}
                        </Col>

                        <Col md="12" sm="12" className="mb-1">
                            Category<span className="label-css">*</span>
                            <Controller
                                name="categoryId"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={categoryOptions}
                                        className="react-select"
                                        classNamePrefix="select"
                                        placeholder="Select Category..."
                                        isClearable={false}
                                    />
                                )}
                            />
                            {errors && errors.categoryId && <div className="text-danger mt-50" style={{ fontSize: '13px' }}>{errors.categoryId.message}</div>}
                        </Col>

                        <Col md="12" sm="12" className="mb-1">
                            Parent Service (Optional)
                            <Controller
                                name="parentServiceId"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={serviceOptions}
                                        className="react-select"
                                        classNamePrefix="select"
                                        placeholder="Select Main Service..."
                                        isClearable
                                    />
                                )}
                            />
                        </Col>

                        <Col md="12" sm="12" className="mb-1">
                            Base Price<span className="label-css">*</span>
                            <Input
                                autoComplete="off"
                                id="basePrice"
                                type="number"
                                placeholder="e.g. 499"
                                invalid={errors.basePrice && true}
                            {...(() => {
                                const { ref, ...rest } = register('basePrice');
                                return {
                                    ...rest,
                                    innerRef: ref
                                };
                            })()}
                        />
                        {errors && errors.basePrice && <FormFeedback>{errors.basePrice.message}</FormFeedback>}
                        </Col>

                        <Col md="12" sm="12" className="mb-1">
                            Price Type<span className="label-css">*</span>
                            <Controller
                                name="priceType"
                                control={control}
                                render={({ field }) => (
                                    <Input type="select" {...field}>
                                        <option value="fixed">Fixed</option>
                                        <option value="hourly">Hourly</option>
                                        <option value="variable">Variable</option>
                                    </Input>
                                )}
                            />
                        </Col>

                        <Col md="12" sm="12" className="mb-1">
                            Duration (Minutes)<span className="label-css">*</span>
                            <Input
                                autoComplete="off"
                                id="estimatedDurationMinutes"
                                type="number"
                                placeholder="e.g. 60"
                                invalid={errors.estimatedDurationMinutes && true}
                            {...(() => {
                                const { ref, ...rest } = register('estimatedDurationMinutes');
                                return {
                                    ...rest,
                                    innerRef: ref
                                };
                            })()}
                        />
                        {errors && errors.estimatedDurationMinutes && <FormFeedback>{errors.estimatedDurationMinutes.message}</FormFeedback>}
                        </Col>

                        <Col md="12" sm="12" className="mb-1">
                            Description
                            <Input
                                autoComplete="off"
                                id="description"
                                type="textarea"
                                placeholder="e.g. Deep cleaning for 1 bathroom"
                                invalid={errors.description && true}
                            {...(() => {
                                const { ref, ...rest } = register('description');
                                return {
                                    ...rest,
                                    innerRef: ref
                                };
                            })()}
                        />
                        </Col>

                        <Col md="12" sm="12" className="mb-1 mt-1 d-flex flex-column">
                            <Label for="isActive" className="form-label" style={{ fontSize: '13px' }}>
                                Status
                            </Label>
                            <div className="form-switch form-check-primary">
                                <Controller
                                    name="isActive"
                                    control={control}
                                    render={({ field }) => (
                                        <Input
                                            type="switch"
                                            id="isActive"
                                            name="isActive"
                                            checked={field.value}
                                            onChange={(e) => field.onChange(e.target.checked)}
                                        />
                                    )}
                                />
                            </div>
                        </Col>

                    </Row>
                    <div className="d-flex mt-2">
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

export default ServiceModal;
