import React from 'react';
import ImageCropper from '@components/image-crop-modal';

import { Input } from 'reactstrap';

const ImageField = ({
    onImageCropped,
    errors,
    handleFileChange,
    showCropper,
    src,
    cropModal,
    handleCropModal,
    onChange,
    cropHeight,
    cropWidth
}) => {
    return (
        <>
            <div>
                <Input
                    type="file"
                    invalid={errors?.image && true}
                    onChange={(e) => {
                        onChange(e?.target?.files);
                        handleFileChange(e);
                    }}
                    // hidden
                    accept="image/png, image/jpeg, image/jpg"
                />
            </div>

            {showCropper && src && cropModal && (
                <ImageCropper
                    open={cropModal}
                    src={src}
                    cropWidth={cropWidth}
                    cropHeight={cropHeight}
                    handleCropModal={handleCropModal}
                    onImageCropped={onImageCropped}
                />
            )}
        </>
    );
};

export default ImageField;
