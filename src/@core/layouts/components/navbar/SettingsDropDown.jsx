import React from 'react';
import { Icon } from '@iconify/react';
import { UncontrolledDropdown, DropdownMenu, DropdownToggle, DropdownItem } from 'reactstrap';
import { Link, useNavigate } from 'react-router-dom';

const SettingsDropDown = () => {
    const navigate = useNavigate();
    return (
        <UncontrolledDropdown tag="li" className="dropdown-language nav-item" title="Setting">
            <DropdownToggle href="/" tag="a" className="nav-link" onClick={(e) => e.preventDefault()}>
                <Icon icon="uil:setting" height="25" width="25" />
            </DropdownToggle>
            <DropdownMenu className="mt-0" end>
                <DropdownItem
                    tag={Link}
                    to="/settings/company-details"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/settings/company-details');
                    }}
                >
                    <Icon icon="fluent-mdl2:page-list" width={15} height={15} className="me-75" />
                    <span className="align-middle">Company Details</span>
                </DropdownItem>
                <DropdownItem
                    tag={Link}
                    to="/setting/policies/privacy-policy"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/setting/policies/privacy-policy');
                    }}
                >
                    <Icon icon="vaadin:hand" width={15} height={15} className="me-75" />
                    <span className="align-middle">Privacy Policy</span>
                </DropdownItem>
                <DropdownItem
                    tag={Link}
                    to="/setting/policies/terms-of-service"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/setting/policies/terms-of-service');
                    }}
                >
                    <Icon icon="icomoon-free:hammer2" width={15} height={15} className="me-75" />
                    <span className="align-middle">Terms Of Service</span>
                </DropdownItem>
                <DropdownItem
                    tag={Link}
                    to="/setting/policies/cancellation-policy"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/setting/policies/cancellation-policy');
                    }}
                >
                    <Icon icon="ic:baseline-block" width={15} height={15} className="me-75" />
                    <span className="align-middle">Cancellation Policy</span>
                </DropdownItem>
                <DropdownItem
                    tag={Link}
                    to="/setting/tagging-intro"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/setting/tagging-intro');
                    }}
                >
                    <Icon icon="mdi:tag" width={15} height={15} className="me-75" />
                    <span className="align-middle">Tagging Intro</span>
                </DropdownItem>
            </DropdownMenu>
        </UncontrolledDropdown>
    );
};

export default SettingsDropDown;
