import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { X, Plus, Trash2 } from 'react-feather';
import {
    Modal, Input, Button, ModalHeader, ModalBody, Form, FormFeedback, Row, Col, Spinner, Label
} from 'reactstrap';
import { Icon } from '@iconify/react/dist/iconify.js';
import * as yup from 'yup';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import Select from 'react-select';

import { createServiceDescription, updateServiceDescription } from '../store';
import { getService } from '../../Service/store';

const CONTENT_TYPE_OPTIONS = [
    { value: 'text', label: 'Text' },
    { value: 'image', label: 'Image' },
    { value: 'process', label: 'Process Steps' }
];

const ServiceDescriptionModal = ({ open, handleModal, data, fetchData }) => {
    const dispatch = useDispatch(); 
    const [loading, setLoading] = useState(false);

    const services = useSelector((state) => state.services?.data || []);
    const serviceOptions = services.map(s => ({ value: s.id || s.serviceId || s._id, label: s.name }));

    // Ensure services are loaded so the dropdown is populated when editing
    useEffect(() => {
        if (!services.length) {
            dispatch(getService());
        }
    }, [dispatch]);

    const CloseBtn = (
        <X
            style={{ height: '1.5rem', width: '1.5rem', backgroundColor: 'transparent' }}
            className={`btn-close ${loading ? 'cursor-not-allowed loader-disabled-btn' : 'cursor-pointer'}`}
            size={15}
            onClick={!loading ? handleModal : null}
        />
    );

    const validationScheme = yup.object().shape({
        serviceId: yup.mixed().required('Service is required.'),
        heading: yup.string().required('Heading is required.'),
        contentTypes: yup.array().min(1, 'Select at least one Content Type.').required('Content Types are required.'),
        shortOrder: yup.number().typeError('Must be a number').required('Short Order is required.'),
        textContent: yup.string().when('contentTypes', {
            is: (types) => types && types.some(t => t.value === 'text'),
            then: () => yup.string().required('Text Content is required.')
        }),
        imageUrls: yup.array().of(
            yup.object().shape({
                url: yup.string().url('Must be a valid URL').required('URL is required')
            })
        ).when('contentTypes', {
            is: (types) => types && types.some(t => t.value === 'image'),
            then: () => yup.array().min(1, 'Add at least one image URL')
        }),
        processSteps: yup.array().of(
            yup.object().shape({
                step: yup.number().typeError('Must be a number').required(),
                title: yup.string().required('Title is required'),
                description: yup.string().required('Description is required')
            })
        ).when('contentTypes', {
            is: (types) => types && types.some(t => t.value === 'process'),
            then: () => yup.array().min(1, 'Add at least one process step')
        })
    });

    const defaultVals = {
        serviceId: '',
        heading: '',
        contentTypes: [],
        shortOrder: 1,
        textContent: '',
        imageUrls: [{ url: '' }],
        processSteps: [{ step: 1, title: '', description: '' }]
    };

    const {
        register, reset, handleSubmit, control, watch, setValue, formState: { errors }
    } = useForm({
        mode: 'onChange',
        resolver: yupResolver(validationScheme),
        defaultValues: defaultVals
    });

    const { fields: imageFields, append: appendImage, remove: removeImage, replace: replaceImages } = useFieldArray({
        control,
        name: 'imageUrls'
    });

    const { fields: processFields, append: appendProcess, remove: removeProcess, replace: replaceProcesses } = useFieldArray({
        control,
        name: 'processSteps'
    });

    const selectedContentTypes = watch('contentTypes') || [];
    const hasText = selectedContentTypes.some(t => t.value === 'text');
    const hasImage = selectedContentTypes.some(t => t.value === 'image');
    const hasProcess = selectedContentTypes.some(t => t.value === 'process');

    const onSubmit = async (formData) => {
        setLoading(true);

        const sId = typeof formData.serviceId === 'object' && formData.serviceId !== null
            ? formData.serviceId.value
            : formData.serviceId;

        const contentTypesArr = formData.contentTypes.map(c => c.value);

        const submitData = {
            serviceId: sId,
            heading: formData.heading,
            contentTypes: contentTypesArr,
            shortOrder: Number(formData.shortOrder)
        };

        if (hasText) submitData.textContent = formData.textContent;
        if (hasImage) submitData.imageUrls = formData.imageUrls.map(img => img.url);
        if (hasProcess) submitData.processSteps = formData.processSteps.map((p) => ({
            step: Number(p.step),
            title: p.title,
            description: p.description
        }));

        if (data?.id) {
            try {
                await dispatch(updateServiceDescription({ id: data.id, data: submitData })).unwrap();
                fetchData();
                handleModal();
            } catch (err) { }
            finally { setLoading(false); }
        } else {
            try {
                await dispatch(createServiceDescription(submitData)).unwrap();
                fetchData();
                handleModal();
            } catch (err) { }
            finally { setLoading(false); }
        }
    };

    // useEffect(() => {
    //     if (!open) return;

    //     if (data && data.id) {
    //         // Find matching service option
    //         const sFormat = serviceOptions.find(o => o.value === data.serviceId) || null;
    //         // Map contentTypes strings → select option objects
    //         const ctFormat = (data.contentTypes || [])
    //             .map(t => CONTENT_TYPE_OPTIONS.find(opt => opt.value === t))
    //             .filter(Boolean);

    //         // Use setValue for simple fields (reliable even with register)
    //         setValue('serviceId', sFormat);
    //         setValue('heading', data.heading || '');
    //         setValue('contentTypes', ctFormat);
    //         setValue('shortOrder', data.shortOrder ?? 1);
    //         setValue('textContent', data.textContent || '');

    //         // Use replace() for field arrays — much more reliable than reset()
    //         replaceImages(
    //             data.imageUrls && data.imageUrls.length > 0
    //                 ? data.imageUrls.map(url => ({ url }))
    //                 : [{ url: '' }]
    //         );
    //         replaceProcesses(
    //             data.processSteps && data.processSteps.length > 0
    //                 ? data.processSteps.map(p => ({ step: p.step, title: p.title, description: p.description }))
    //                 : [{ step: 1, title: '', description: '' }]
    //         );
    //     } else {
    //         // Clear form for Add mode
    //         reset(defaultVals);
    //     }
    // }, [data, open, serviceOptions.length]);

    useEffect(() => {
    if (!open) return;

    // wait until services are loaded
    if (services.length === 0) return;

    if (data && data.id) {

        const serviceOption = serviceOptions.find(
            (o) => o.value === data.serviceId
        );

        const ctFormat = (data.contentTypes || [])
            .map((t) =>
                CONTENT_TYPE_OPTIONS.find((opt) => opt.value === t)
            )
            .filter(Boolean);

        reset({
            serviceId: serviceOption || null,
            heading: data.heading || '',
            contentTypes: ctFormat,
            shortOrder: data.shortOrder ?? 1,
            textContent: data.textContent || ''
        });

        replaceImages(
            data.imageUrls?.length
                ? data.imageUrls.map((url) => ({ url }))
                : [{ url: '' }]
        );

        replaceProcesses(
            data.processSteps?.length
                ? data.processSteps.map((p) => ({
                      step: p.step,
                      title: p.title,
                      description: p.description
                  }))
                : [{ step: 1, title: '', description: '' }]
        );

    } else {
        reset(defaultVals);
    }
}, [data, open, services]);
    return (
        <Modal isOpen={open} className="sidebar-md" modalClassName="modal-slide-in" contentClassName="pt-0" backdrop={true}>
            <ModalHeader className="mb-1" toggle={handleModal} close={CloseBtn} tag="div">
                <h5 className="modal-title header-label">
                    <Icon icon="ic:baseline-description" className="icon-color" width={22} height={22} />
                    &nbsp;{data?.id ? 'Edit Service Description' : 'Add Service Description'}
                </h5>
            </ModalHeader>
            <ModalBody className="flex-grow-1" style={{ overflowY: 'auto' }}>
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Row>
                        <Col md="12" sm="12" className="mb-1">
                            Service<span className="label-css">*</span>
                            <Controller
                                name="serviceId"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={serviceOptions}
                                        className="react-select"
                                        classNamePrefix="select"
                                        placeholder="Select Service..."
                                        isClearable={false}
                                        isDisabled={!!data?.id}
                                    />
                                )}
                            />
                            {errors.serviceId && <div className="text-danger mt-50" style={{ fontSize: '13px' }}>{errors.serviceId.message}</div>}
                        </Col>

                        <Col md="12" sm="12" className="mb-1">
                            Heading<span className="label-css">*</span>
                            <Input
                                id="heading"
                                type="text"
                                placeholder="e.g. Our Policy"
                                invalid={!!errors.heading}
                                {...(() => { const { ref, ...rest } = register('heading'); return { ...rest, innerRef: ref }; })()}
                            />
                            {errors.heading && <FormFeedback>{errors.heading.message}</FormFeedback>}
                        </Col>

                        <Col md="12" sm="12" className="mb-1">
                            Content Types<span className="label-css">*</span>
                            <Controller
                                name="contentTypes"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        isMulti
                                        options={CONTENT_TYPE_OPTIONS}
                                        className="react-select"
                                        classNamePrefix="select"
                                        placeholder="Select Content Types..."
                                    />
                                )}
                            />
                            {errors.contentTypes && <div className="text-danger mt-50" style={{ fontSize: '13px' }}>{errors.contentTypes.message}</div>}
                        </Col>

                        {/* DYNAMIC FIELDS */}
                        {hasText && (
                            <Col md="12" sm="12" className="mb-1 mt-1 p-1 border rounded rounded-3">
                                <Label className="fw-bold mb-1"><Icon icon="lucide:text" /> Text Content</Label>
                                <Input
                                    type="textarea"
                                    rows="4"
                                    placeholder="Enter your content here..."
                                    invalid={!!errors.textContent}
                                    {...(() => { const { ref, ...rest } = register('textContent'); return { ...rest, innerRef: ref }; })()}
                                />
                                {errors.textContent && <FormFeedback>{errors.textContent.message}</FormFeedback>}
                            </Col>
                        )}

                        {hasImage && (
                            <Col md="12" sm="12" className="mb-1 mt-1 p-1 border rounded rounded-3">
                                <Label className="fw-bold mb-1 d-block"><Icon icon="lucide:image" /> Image URLs</Label>
                                {imageFields.map((field, index) => (
                                    <div key={field.id} className="d-flex align-items-center mb-1">
                                        <div className="flex-grow-1 me-1">
                                            <Input
                                                type="text"
                                                placeholder="https://example.com/image.jpg"
                                                invalid={!!errors.imageUrls?.[index]?.url}
                                                {...(() => { const { ref, ...rest } = register(`imageUrls.${index}.url`); return { ...rest, innerRef: ref }; })()}
                                            />
                                            {errors.imageUrls?.[index]?.url && <FormFeedback>{errors.imageUrls[index].url.message}</FormFeedback>}
                                        </div>
                                        <Button.Ripple
                                            color="danger"
                                            outline
                                            className="btn-icon"
                                            disabled={imageFields.length === 1}
                                            onClick={() => removeImage(index)}
                                        >
                                            <Trash2 size={14} />
                                        </Button.Ripple>
                                    </div>
                                ))}
                                <Button.Ripple size="sm" color="primary" onClick={() => appendImage({ url: '' })}>
                                    <Plus size={14} /> Add Another Image
                                </Button.Ripple>
                            </Col>
                        )}

                        {hasProcess && (
                            <Col md="12" sm="12" className="mb-1 mt-1 p-1 border rounded rounded-3">
                                <Label className="fw-bold mb-1 d-block"><Icon icon="lucide:list" /> Process Steps</Label>
                                {processFields.map((field, index) => (
                                    <div key={field.id} className="mb-2 p-1 border border-secondary rounded">
                                        <div className="d-flex justify-content-between mb-1">
                                            <span className="fw-bold">Step {index + 1}</span>
                                            <Button.Ripple
                                                color="danger"
                                                outline
                                                size="sm"
                                                className="btn-icon"
                                                disabled={processFields.length === 1}
                                                onClick={() => removeProcess(index)}
                                            >
                                                <Trash2 size={12} />
                                            </Button.Ripple>
                                        </div>
                                        <Label>Step Number</Label>
                                        <Input
                                            type="number"
                                            className="mb-1"
                                            invalid={!!errors.processSteps?.[index]?.step}
                                            {...(() => { const { ref, ...rest } = register(`processSteps.${index}.step`); return { ...rest, innerRef: ref }; })()}
                                        />

                                        <Label>Title</Label>
                                        <Input
                                            type="text"
                                            className="mb-1"
                                            placeholder="e.g. Inspection"
                                            invalid={!!errors.processSteps?.[index]?.title}
                                            {...(() => { const { ref, ...rest } = register(`processSteps.${index}.title`); return { ...rest, innerRef: ref }; })()}
                                        />
                                        {errors.processSteps?.[index]?.title && <FormFeedback className="d-block">{errors.processSteps[index].title.message}</FormFeedback>}

                                        <Label>Description</Label>
                                        <Input
                                            type="textarea"
                                            placeholder="e.g. We complete the service."
                                            invalid={!!errors.processSteps?.[index]?.description}
                                            {...(() => { const { ref, ...rest } = register(`processSteps.${index}.description`); return { ...rest, innerRef: ref }; })()}
                                        />
                                        {errors.processSteps?.[index]?.description && <FormFeedback className="d-block">{errors.processSteps[index].description.message}</FormFeedback>}
                                    </div>
                                ))}
                                <Button.Ripple size="sm" color="primary" onClick={() => appendProcess({ step: processFields.length + 1, title: '', description: '' })}>
                                    <Plus size={14} /> Add Another Step
                                </Button.Ripple>
                            </Col>
                        )}

                        <Col md="12" sm="12" className="mb-1 mt-1">
                            Short Order<span className="label-css">*</span>
                            <Input
                                id="shortOrder"
                                type="number"
                                placeholder="e.g. 1"
                                invalid={!!errors.shortOrder}
                                {...register('shortOrder')}
                            />
                            {errors.shortOrder && <FormFeedback>{errors.shortOrder.message}</FormFeedback>}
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
                            <Button className="me-1" outline color="secondary" onClick={() => reset()}>
                                Reset
                            </Button>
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

export default ServiceDescriptionModal;
