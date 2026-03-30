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
import { createCategory, updateCategory } from '../store';
import { useDispatch } from 'react-redux';

const CategoryModal = ({ open, handleModal, data, getAllCategory, categories }) => {

    // dispatch object
    const dispatch = useDispatch();

    // stated
    const [loading, setLoading] = useState(false);

    // Filter out the current category from the parent dropdown to prevent mapping an item as its own parent
    const categoryOptions = categories
        .filter(c => c.id !== data?.id)
        .map(c => ({ value: c.id, label: c.name }));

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
        name: yup.string().required('Category Name is required.'),
        description: yup.string().optional(),
        displayOrder: yup.number().typeError('Must be a number').required('Display Order is required'),
        isActive: yup.boolean().required(),
        parentCategoryId: yup.string().nullable(),
    });

    const defaultVals = {
        name: data?.name || '',
        description: data?.description || '',
        displayOrder: data?.displayOrder || 1,
        isActive: data?.isActive !== undefined ? data.isActive : true,
        parentCategoryId: data?.parentCategoryId || null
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
        const submitData = {
            ...formData,
            // react-select returns an object or null, ensure we parse correctly
            parentCategoryId: typeof formData.parentCategoryId === 'object' && formData.parentCategoryId !== null 
                ? formData.parentCategoryId.value 
                : formData.parentCategoryId
        };

        // If the empty select is used, make sure it submits null instead of empty string
        if (!submitData.parentCategoryId) {
            submitData.parentCategoryId = null;
        }

        if (data?.id) {
            // Edit
            try {
                await dispatch(updateCategory({ id: data?.id, data: submitData })).unwrap();
                handleModal();
                setLoading(false);
            } catch (err) {
                setLoading(false);
            }
        } else {
            // Create
            try {
                await dispatch(createCategory(submitData)).unwrap();
                handleModal();
                setLoading(false);
            } catch (err) {
                setLoading(false);
            }
        }
    };

    useEffect(() => {
        // Pre-fill react-select value if editing or adding subcategory
        let pId = data?.parentCategoryId || null;
        let selectFormat = null;
        if (pId) {
            const found = categoryOptions.find(o => o.value === pId);
            if (found) selectFormat = found;
        }

        reset({ 
            ...defaultVals,
            parentCategoryId: selectFormat 
        });
    }, [data, reset]);

    return (
        <Modal isOpen={open} className="sidebar-md" modalClassName="modal-slide-in" contentClassName="pt-0" backdrop={true}>
            <ModalHeader className="mb-1" toggle={handleModal} close={CloseBtn} tag="div">
                <h5 className="modal-title header-label">
                    <Icon icon="carbon:category" className="icon-color" width={22} height={22} />
                    &nbsp;
                    {data?.id ? 'Edit Category' : (data?.parentCategoryId ? 'Add Sub Category' : 'Add Category')}
                </h5>
            </ModalHeader>
            <ModalBody className="flex-grow-1">
                <Form onSubmit={handleSubmit(onSubmit)}>
                    <Row>
                        <Col md="12" sm="12" className="mb-1">
                            Name<span className="label-css">*</span>
                            <Input
                                autoComplete="off"
                                id="name"
                                type="text"
                                placeholder="e.g. Bathroom Cleaning"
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
                            Description
                            <Input
                                autoComplete="off"
                                id="description"
                                type="textarea"
                                placeholder="e.g. Deep cleaning for bathrooms"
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

                        <Col md="12" sm="12" className="mb-1">
                            Parent Category (Optional)
                            <Controller
                                name="parentCategoryId"
                                control={control}
                                render={({ field }) => (
                                    <Select
                                        {...field}
                                        options={categoryOptions}
                                        className="react-select"
                                        classNamePrefix="select"
                                        placeholder="Select Main Category..."
                                        isClearable
                                    />
                                )}
                            />
                        </Col>

                        <Col md="12" sm="12" className="mb-1">
                            Display Order<span className="label-css">*</span>
                            <Input
                                autoComplete="off"
                                id="displayOrder"
                                type="number"
                                placeholder="e.g. 1"
                                invalid={errors.displayOrder && true}
                            {...(() => {
                                const { ref, ...rest } = register('displayOrder');
                                return {
                                    ...rest,
                                    innerRef: ref
                                };
                            })()}
                        />
                            {errors && errors.displayOrder && <FormFeedback>{errors.displayOrder.message}</FormFeedback>}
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

export default CategoryModal;
