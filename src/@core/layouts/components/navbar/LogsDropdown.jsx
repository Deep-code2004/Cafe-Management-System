import React from 'react';
import { Icon } from '@iconify/react';
import { UncontrolledDropdown, DropdownMenu, DropdownToggle, DropdownItem } from 'reactstrap';
import { Link, useNavigate } from 'react-router-dom';

const LogsDropDown = () => {
    const navigate = useNavigate();
    return (
        <UncontrolledDropdown tag="li" className="dropdown-language nav-item" title="Logs">
            <DropdownToggle href="/" tag="a" className="nav-link" onClick={(e) => e.preventDefault()}>
                <Icon icon="material-symbols:browse-activity-outline" height="25" width="25" />
            </DropdownToggle>
            <DropdownMenu className="mt-0" end>
                {/* <DropdownItem
                    tag={Link}
                    to="/logs/activity-logs"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/logs/activity-logs');
                    }}
                >
                    <Icon icon="tabler:activity" width={15} height={15} className="me-75" />
                    <span className="align-middle">Activity Logs</span>
                </DropdownItem> */}
                <DropdownItem
                    tag={Link}
                    to="/logs/session-logs"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/logs/session-logs');
                    }}
                >
                    <Icon icon="carbon:mobile-session" width={15} height={15} className="me-75" />
                    <span className="align-middle">Session Logs</span>
                </DropdownItem>
                <DropdownItem
                    tag={Link}
                    to="/logs/sms-logs"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/logs/sms-logs');
                    }}
                >
                    <Icon icon="subway:sms-3" width={15} height={15} className="me-75" />
                    <span className="align-middle">SMS Logs</span>
                </DropdownItem>
                <DropdownItem
                    tag={Link}
                    to="/logs/audit-logs"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/logs/audit-logs');
                    }}
                >
                    <Icon icon="tabler:activity" width={15} height={15} className="me-75" />
                    <span className="align-middle">Audit Logs</span>
                </DropdownItem>
                <DropdownItem
                    tag={Link}
                    to="/logs/call-logs"
                    onClick={(e) => {
                        e.preventDefault();
                        navigate('/logs/call-logs');
                    }}
                >
                    <Icon icon="material-symbols:call-log" width={15} height={15} className="me-75" />
                    <span className="align-middle">Call Logs</span>
                </DropdownItem>
            </DropdownMenu>
        </UncontrolledDropdown>
    );
};

export default LogsDropDown;
