// ** Reactstrap Imports
import { Icon } from '@iconify/react/dist/iconify.js';
import { useSelector } from 'react-redux';
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge } from 'reactstrap';
import AboutShimmer from '../About/AboutShimmer';
import { Fragment, useState, useEffect } from 'react';
import { Edit, Eye } from 'react-feather';
import { useSkin } from '@hooks/useSkin';
import ImageModal from '@src/@core/components/image-modal';

const Document = ({ loading }) => {
    const profile = useSelector((state) => state.profile.vendorData);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imageModal, setImageModal] = useState(false);
    const { skin } = useSkin();

    return (
        <Fragment>
            {!loading ? (
                <Card>
                    <CardHeader className="d-block pb-0 pt-1">
                        <div className="d-flex flex-wrap justify-content-between align-items-center w-100 ">
                            <Icon icon="icons8:document" width={22} height={22} className="me-25 text-primary" />
                            <span className="header-label dark-mode" style={{ fontSize: '16px', flex: 1 }}>
                                Documents(s)
                            </span>
                        </div>
                    </CardHeader>
                    <CardBody>
                        <Row className="border-bottom mb-1">
                            <p
                                style={{
                                    fontSize: '13px',
                                    color: skin === 'dark' ? '#b4b7bd' : '#6e6b7b',
                                    width: '830px',
                                    marginBottom: '7px'
                                }}
                            >
                                View the Document associated with your profile.
                            </p>
                        </Row>

                        {profile?.EntityDocuments?.length > 0 && (
                            <Row>
                                {profile?.EntityDocuments.map((field, index) => (
                                    <Col xxl="6" xl="12" lg="12" md="12" sm="12" className="mb-50" key={index}>
                                        <div className="border-1 rounded border-dashed">
                                            <div className="d-flex align-items-center">
                                                <div className="flex-shrink-0 me-2">
                                                    <div className="avatar-sm">
                                                        <div className="avatar-title bg-light text-primary rounded fs-24">
                                                            <Icon icon="fa-solid:file-pdf" color="" width={25} height={25} />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex-grow-1 overflow-hidden">
                                                    <h5 className="fs-13 fw-bold mb-0">{field?.DocumentMaster?.name}</h5>
                                                    <span>{field?.documentNumber ? field?.documentNumber : '-'}</span>
                                                </div>
                                                {field?.document?.location && (
                                                    <div className="flex-shrink-0 ms-2">
                                                        <div className="d-flex gap-1">
                                                            <Eye
                                                                className="me-1"
                                                                cursor="pointer"
                                                                size={15}
                                                                color="#00cfe8"
                                                                onClick={() => {
                                                                    const imageUrl = field?.document?.location
                                                                        ? field?.document?.location
                                                                        : DefaultAvatar;

                                                                    const imageName = imageUrl.split(/[\\/]/).pop();
                                                                    const imageData = {
                                                                        imageUrl,
                                                                        imageName
                                                                    };

                                                                    setSelectedImage(imageData);
                                                                    setImageModal(true);
                                                                }}
                                                            />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </Col>
                                ))}
                            </Row>
                        )}
                    </CardBody>
                </Card>
            ) : (
                <AboutShimmer />
            )}{' '}
            <ImageModal open={imageModal} handleModal={() => setImageModal(!imageModal)} selectedImage={selectedImage} />
        </Fragment>
    );
};

export default Document;
