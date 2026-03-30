// ** React Imports
import { useEffect } from 'react';
import { NavLink } from 'react-router-dom';

// ** Icons Imports
import { Disc, X, Circle } from 'react-feather';

// ** Service Constant Import
import service from '@src/service/constant';

// ** Configs
import themeConfig from '@configs/themeConfig';

// ** Utils
import { getUserData } from '@utils';
import { useSelector } from 'react-redux';

const VerticalMenuHeader = (props) => {
    // ** Props
    const { menuCollapsed, setMenuCollapsed, setMenuVisibility, setGroupOpen, menuHover, menuVisibility } = props;

    // ** Vars
    const user = getUserData();

    // ** Reset open group
    useEffect(() => {
        if (!menuHover && menuCollapsed) setGroupOpen([]);
    }, [menuHover, menuCollapsed]);

    // ** Menu toggler component
    const Toggler = () => {
        if (!menuCollapsed) {
            return (
                <Disc
                    size={20}
                    data-tour="toggle-icon"
                    className="text-primary toggle-icon d-none d-xl-block"
                    onClick={() => setMenuCollapsed(true)}
                />
            );
        } else {
            return (
                <Circle
                    size={20}
                    data-tour="toggle-icon"
                    className="text-primary toggle-icon d-none d-xl-block"
                    onClick={() => setMenuCollapsed(false)}
                />
            );
        }
    };

    return (
        <div className="navbar-header">
            <ul className="nav navbar-nav flex-row">
                <li className="nav-item" style={{ width: 'calc(94% - 26px)' }}>
                    <NavLink
                        to={user ? '/dashboard' : '/'}
                        className={`navbar-brand ${
                            !menuCollapsed || (menuCollapsed && menuHover) || menuVisibility ? 'justify-content-center' : ''
                        }`}
                    >
                        {menuCollapsed == false || (menuCollapsed == true && menuHover == true) || menuVisibility == true ? (
                            <>
                                <span className="d-inline-block">
                                    <img
                                        style={{
                                            width: '45px',
                                            height: '33px'
                                        }}
                                        src={themeConfig.app.appLogo}
                                        alt="logo"
                                    />
                                </span>
                                <h2 className="brand-text mb-0">{themeConfig.app.appName}</h2>
                            </>
                        ) : (
                            <span className="brand-logo">
                                <img src={themeConfig.app.appIcon} height={40} width="auto" alt="Company icon" />
                            </span>
                        )}
                    </NavLink>
                </li>
                <li className="nav-item nav-toggle">
                    <div className="nav-link modern-nav-toggle cursor-pointer">
                        <Toggler />
                        <X onClick={() => setMenuVisibility(false)} className="toggle-icon icon-x d-block d-xl-none" size={20} />
                    </div>
                </li>
            </ul>
        </div>
    );
};

export default VerticalMenuHeader;
