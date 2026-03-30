// ** Reactstrap Imports
import { Icon } from '@iconify/react/dist/iconify.js';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Card, CardBody, CardHeader, CardTitle, Col, Row, Badge, CardImg } from 'reactstrap';
import AboutShimmer from '../About/AboutShimmer';
import { Fragment, useState, useEffect } from 'react';
import { Edit, Eye } from 'react-feather';
import { useSkin } from '@hooks/useSkin';
import ImageModal from '@src/@core/components/image-modal';
import DefaultAvatar from '@src/assets/images/default-banner.png';
import Masonry from 'react-masonry-css';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css'; // Import the required styles
import 'yet-another-react-lightbox/plugins/captions.css';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import 'yet-another-react-lightbox/plugins/thumbnails.css';
import { getGalleryOptions } from '../../store';
import GalleryShimmer from './GalleryShimmer';

const Gallery = ({ active }) => {
    const galleryOptions = useSelector((state) => state.profile.gallery);
    const [selectedImage, setSelectedImage] = useState(null);
    const [imageModal, setImageModal] = useState(false);
    const { skin } = useSkin();
    const dispatch = useDispatch();

    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxImages, setLightboxImages] = useState([]);
    const [lightboxIndex, setLightboxIndex] = useState(0);
    const [loading, setLoading] = useState(false);
    const [isDataLoaded, setIsDataLoaded] = useState(false);

    const getAllGalleryOptions = async () => {
        setLoading(true);
        await dispatch(getGalleryOptions())
            .unwrap()
            .then(() => {
                setLoading(false);
            })
            .catch((err) => {
                setLoading(false);
                console.error('err: ', err);
            });
    };

    useEffect(() => {
        if (active === 'gallery' && !isDataLoaded) {
            getAllGalleryOptions();
            setIsDataLoaded(true);
        }
    }, [active, isDataLoaded]);

    const breakpointColumnsObj = {
        default: 5,
        1500: 4,
        1300: 3,
        1199: 4,
        992: 3,
        768: 2,
        576: 1
    };
    return (
        <Fragment>
            {!loading ? (
                <Card>
                    <CardHeader className="d-block pb-0 pt-1">
                        <div className="d-flex flex-wrap justify-content-between align-items-center w-100">
                            <Icon icon="solar:gallery-outline" width={20} height={20} className="me-25 text-primary" />

                            <span className="header-label dark-mode" style={{ fontSize: '16px', flex: 1 }}>
                                Gallery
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
                                View the Gallery associated with your profile.
                            </p>
                        </Row>

                        <Masonry
                            className="my-masonry-grid custom-gap gallery-masonry-grid"
                            breakpointCols={breakpointColumnsObj}
                            columnClassName="my-masonry-grid_column"
                        >
                            {galleryOptions?.map((field, index) => {
                                const imgSrc = field?.image?.location || DefaultAvatar;

                                return (
                                    <Card
                                        key={index}
                                        className="border position-relative custom-card gallery-image-card"
                                        onClick={() => {
                                            setLightboxImages(
                                                galleryOptions.map((item) => ({
                                                    src: item?.image?.location || DefaultAvatar,
                                                    title: item?.image?.title
                                                }))
                                            );
                                            setLightboxIndex(index);
                                            setLightboxOpen(true);
                                        }}
                                        style={{ cursor: 'pointer' }}
                                    >
                                        <div className="image-container">
                                            <CardImg top src={imgSrc} alt="Vendor Gallery" className="gallery-image" />
                                            <div className="overlay"></div>
                                        </div>
                                    </Card>
                                );
                            })}
                        </Masonry>
                    </CardBody>
                </Card>
            ) : (
                <GalleryShimmer />
            )}{' '}
            {lightboxOpen && (
                <Lightbox
                    plugins={[Captions, Thumbnails]}
                    open={lightboxOpen}
                    close={() => setLightboxOpen(false)}
                    index={lightboxIndex}
                    slides={lightboxImages}
                    render={{
                        thumbnails: (slide, index) => (
                            <div
                                key={index}
                                onClick={() => setLightboxIndex(index)}
                                style={{
                                    cursor: 'pointer',
                                    margin: '0 5px',
                                    display: 'inline-block',
                                    width: '60px',
                                    height: '60px',
                                    backgroundImage: `url(${slide.src})`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center',
                                    border: '2px solid #ccc',
                                    borderRadius: '5px'
                                }}
                            ></div>
                        )
                    }}
                />
            )}
            <ImageModal open={imageModal} handleModal={() => setImageModal(!imageModal)} selectedImage={selectedImage} />
        </Fragment>
    );
};

export default Gallery;
