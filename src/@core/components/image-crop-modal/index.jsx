import { Icon } from '@iconify/react/dist/iconify.js';
import React, { useState } from 'react';
import Cropper from 'react-easy-crop';
import { Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';

const ImageCropper = ({ open, src, handleCropModal, onImageCropped, cropWidth, cropHeight }) => {
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

    const handleCropComplete = (croppedArea, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels);
    };
    const createImage = (url) =>
        new Promise((resolve, reject) => {
            const image = new Image();
            image.addEventListener('load', () => resolve(image));
            image.addEventListener('error', (error) => reject(error));
            image.src = url;
        });

    function getRadianAngle(degreeValue) {
        return (degreeValue * Math.PI) / 180;
    }

    function rotateSize(width, height, rotation) {
        const rotRad = getRadianAngle(rotation);

        return {
            width: Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
            height: Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height)
        };
    }

    async function getCroppedImg(imageSrc, pixelCrop, rotation = 0, flip = { horizontal: false, vertical: false }, zoom = 1) {
        const image = await createImage(imageSrc);
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        if (!ctx) {
            return null;
        }

        const rotRad = getRadianAngle(rotation);

        // Calculate the bounding box of the rotated image
        const { width: bBoxWidth, height: bBoxHeight } = rotateSize(image.width, image.height, rotation);

        // Set canvas size to match the bounding box
        canvas.width = bBoxWidth;
        canvas.height = bBoxHeight;

        // Translate canvas context to the center of the image
        ctx.translate(bBoxWidth / 2, bBoxHeight / 2);
        ctx.rotate(rotRad);
        ctx.scale(flip.horizontal ? -1 : 1, flip.vertical ? -1 : 1);
        ctx.translate(-image.width / 2, -image.height / 2);

        // Draw the image with the applied rotation and flip
        ctx.drawImage(image, 0, 0);

        const croppedCanvas = document.createElement('canvas');
        const croppedCtx = croppedCanvas.getContext('2d');

        if (!croppedCtx) {
            return null;
        }

        // Set the size of the cropped canvas
        croppedCanvas.width = cropWidth;
        croppedCanvas.height = cropHeight;

        // Calculate scaled crop area
        const scaleX = image.width / bBoxWidth;
        const scaleY = image.height / bBoxHeight;

        const scaledCrop = {
            x: (pixelCrop.x * scaleX) / zoom,
            y: (pixelCrop.y * scaleY) / zoom,
            width: (pixelCrop.width * scaleX) / zoom,
            height: (pixelCrop.height * scaleY) / zoom
        };

        // Draw the cropped image onto the new canvas
        croppedCtx.drawImage(canvas, scaledCrop.x, scaledCrop.y, scaledCrop.width, scaledCrop.height, 0, 0, cropWidth, cropHeight);

        // Return the cropped image as a Base64 string
        // return croppedCanvas.toDataURL('image/jpeg');

        const fileType = imageSrc.includes('image/png') ? 'image/png' : 'image/jpeg';

        return croppedCanvas.toDataURL(fileType);
    }

    const onCrop = async () => {
        if (croppedAreaPixels) {
            const croppedImage = await getCroppedImg(src, croppedAreaPixels);
            onImageCropped(croppedImage);
            handleCropModal();
        }
    };

    return (
        <Modal isOpen={open} className="modal-dialog-centered" size="md">
            <ModalHeader toggle={handleCropModal} tag="div">
                <h5 className="modal-title d-flex align-items-center">
                    <Icon icon="material-symbols:crop" className="icon-color" width="24" height="24" />
                    &nbsp;&nbsp;
                    <span>Crop Image</span>
                </h5>
            </ModalHeader>
            <ModalBody style={{ height: '38vh' }}>
                <Cropper
                    image={src}
                    crop={crop}
                    zoom={zoom}
                    aspect={cropWidth / cropHeight} // 1:1 aspect ratio for 256x256
                    onCropChange={setCrop}
                    onCropComplete={handleCropComplete}
                    onZoomChange={setZoom}
                    style={{
                        containerStyle: { height: '38vh' }
                    }}
                />
            </ModalBody>
            <ModalFooter className="d-flex">
                <Button color="primary" onClick={onCrop}>
                    Save
                </Button>
                <Button color="primary" onClick={handleCropModal} outline>
                    Cancel
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default ImageCropper;
