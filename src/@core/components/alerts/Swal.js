import Swal from 'sweetalert2';

export const confirmationSwal = async ({ title, text, cancelButtonCss }) => {
    return Swal.fire({
        title: title || '',
        text: text || '',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonText: 'Ok',
        cancelButtonText: 'Cancel',
        reverseButtons: true,
        customClass: {
            confirmButton: 'btn btn-success',
            cancelButton: cancelButtonCss || 'btn btn-danger me-1'
        },
        buttonsStyling: false
    });
};

export const successSwal = async ({ title, text, cancelButtonCss }) => {
    return Swal.fire({
        title: title || '',
        text: text || '',
        icon: 'success',
        customClass: {
            confirmButton: 'btn btn-success',
            cancelButton: cancelButtonCss || 'btn btn-danger me-1'
        },
        buttonsStyling: false
    });
};

export const errorSwal = async ({ title, text, cancelButtonCss }) => {
    return Swal.fire({
        title: title || '',
        text: text || '',
        icon: 'error',
        customClass: {
            confirmButton: 'btn btn-success',
            cancelButton: cancelButtonCss || 'btn btn-danger me-1'
        },
        buttonsStyling: false
    });
};

export const processSwal = async ({ title, text, cancelButtonCss, showConfirmButton }) => {
    return Swal.fire({
        title: title,
        text: text,
        icon: 'info',
        customClass: {
            confirmButton: 'btn btn-success',
            cancelButton: cancelButtonCss || 'btn btn-danger me-1'
        },
        buttonsStyling: false,
        showConfirmButton: showConfirmButton
    });
};

export const cancelSwal = async ({ title, text, cancelButtonCss, showConfirmButton }) => {
    return Swal.fire({
        title: title,
        text: text,
        icon: 'error',
        customClass: {
            confirmButton: 'btn btn-success',
            cancelButton: cancelButtonCss || 'btn btn-danger me-1'
        },
        buttonsStyling: false,
        showConfirmButton: showConfirmButton
    });
};
