import React, { Fragment, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Button, Card, CardBody, CardImg, CardText, CardTitle, Col, Row, Input, InputGroup, InputGroupText, Badge } from 'reactstrap';
import { getBusinessOwnerByToken } from '../Dashboard/store';
import { Search } from 'react-feather';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import enums from '@src/utility/enums';
import OwnerBranchCardShimmer from './OwnerBranchSelectionShimmer';
import NoBranchData from '../../../src/assets/images/NoBranchData.png';
import { Icon } from '@iconify/react';
import { handleLogout } from '@src/redux/authentication';
import { handleImageError } from '@src/utility/Utils';
const index = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [branchData, setBranchData] = useState([]);

    const [selectedBranchId, setSelectedBranchId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSearch = (e) => {
        const value = e?.target?.value;
        setSearchTerm(value);
    };

    const getStatusLabel = (status) => {
        const statusLabels = {
            1: 'Pending',
            2: 'Processing',
            3: 'Approved',
            4: 'Rejected',
            5: 'Blocked'
        };
        return statusLabels[status] || 'Unknown';
    };

    const getStatusColor = (status) => {
        const statusColors = {
            1: 'warning', // Pending (Yellow)
            2: 'primary', // Processing (Blue)
            3: 'success', // Approved (Green)
            4: 'danger', // Rejected (Red)
            5: 'dark' // Blocked (Black/Grey)
        };
        return statusColors[status] || 'secondary';
    };

    const getBusinessOwnerVendorData = () => {
        setIsLoading(true);
        dispatch(getBusinessOwnerByToken())
            .unwrap()
            .then((result) => {
                setIsLoading(false);
                setBranchData(result);
            })
            .catch((err) => {
                setIsLoading(false);
                console.log('err', err);
                setBranchData([]);
            });
    };

    const handleBranchSelection = (id) => {
        setSelectedBranchId(id);
    };
    const handleVendorOwner = (id) => {
        if (!id) {
            toast.warning('Please Select Branch before continue!');
        }
        if (id) {
            localStorage.setItem('vendorId', id);

            navigate('/dashboard');
        }
    };

    const filteredBranches = branchData?.filter(
        (item) =>
            item?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item?.Business?.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
    useEffect(() => {
        getBusinessOwnerVendorData();
    }, []);
    return (
        <Fragment>
            <div className="px-5 pt-1">
                <Row>
                    <Col md="12" sm="12">
                        <div className="d-flex justify-content-between">
                            <h3>Select Branch</h3>
                            <Button
                                color="primary"
                                size="sm"
                                className="mb-1"
                                onClick={() => {
                                    dispatch(handleLogout());
                                    navigate('/login');
                                }}
                            >
                                Back To Login
                            </Button>
                        </div>
                    </Col>
                </Row>
                {!isLoading && (
                    <>
                        <Row>
                            <Col md="12" sm="12" className="mb-1">
                                <InputGroup>
                                    <InputGroupText>
                                        <Search size={16} />
                                    </InputGroupText>
                                    <Input placeholder="Search Branch by name or address..." value={searchTerm} onChange={handleSearch} />
                                </InputGroup>
                            </Col>
                        </Row>
                    </>
                )}
                <Row className="mt-1 match-height">
                    {isLoading ? (
                        <OwnerBranchCardShimmer />
                    ) : !isLoading && filteredBranches?.length > 0 ? (
                        filteredBranches?.length > 0 &&
                        filteredBranches
                            ?.sort((a, b) => (a?.status === enums?.VendorStatus?.Approved ? -1 : 1))
                            .map((item, index) => {
                                return (
                                    <Col md="3" sm="12" key={index}>
                                        <Card className="mb-1 dashboard-card dashboard-card-border position-relative custom-card">
                                            <div className="position-relative">
                                                <CardImg
                                                    top
                                                    src={item?.logo?.location || 'placeholder-image.png'}
                                                    alt="Branch Image"
                                                    className="branch-image"
                                                />
                                                {/* Black gradient overlay */}
                                                <div className="image-overlay">
                                                    <CardTitle className="mb-0">
                                                        <h3 className="text-white fw-bold mb-0">{item?.name}</h3>
                                                    </CardTitle>
                                                </div>
                                                {item?.status && (
                                                    <Badge color={getStatusColor(item?.status)} className="hover-badge">
                                                        <span className="status-text me-1">{getStatusLabel(item?.status)}</span>
                                                    </Badge>
                                                )}
                                            </div>
                                            <CardBody className="d-flex flex-column justify-content-between h-100">
                                                <div>
                                                    <CardTitle tag="h3" className="mb-0 fw-bold">
                                                        {item?.Business?.name}
                                                    </CardTitle>

                                                    <CardText className="mt-1 d-flex mb-1" title={item?.address}>
                                                        <span className="me-2">
                                                            <Icon icon="tdesign:location" width={20} height={20} />
                                                        </span>
                                                        <span className="flex-grow-1 truncated-text">{item?.address}</span>
                                                    </CardText>
                                                </div>
                                                <div className="mt-auto">
                                                    {item?.status == enums?.VendorStatus?.Approved ? (
                                                        <Button
                                                            color="primary"
                                                            onClick={() => handleVendorOwner(item?.id)}
                                                            outline
                                                            block
                                                            className="mt-auto"
                                                        >
                                                            Select Branch
                                                        </Button>
                                                    ) : (
                                                        <div style={{ height: '40px' }}></div> // Keeps space for button
                                                    )}
                                                </div>
                                            </CardBody>
                                        </Card>
                                    </Col>
                                );
                            })
                    ) : (
                        <div className="text-center">
                            <div className="d-flex justify-content-center align-items-center mb-0">
                                <img className="no-data-image" src={NoBranchData} alt="No Branch Data" onError={handleImageError} />
                            </div>
                            <div
                                className="d-block justify-content-center align-items-center mt-2"
                                style={{ fontWeight: 'bold', color: 'grey', fontSize: '14px' }}
                            >
                                <p className="mb-25 mt-2">No Branch Recorded Yet!</p>
                            </div>
                        </div>
                    )}
                </Row>
            </div>
        </Fragment>
    );
};

export default index;
