// ** React Imports
import { Link } from 'react-router-dom';

// ** Reactstrap Imports
import { Button } from 'reactstrap';

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin';

// ** Utils
import { getUserData, handleImageError } from '@utils';
import themeConfig from '@configs/themeConfig';

// ** Styles
import '@styles/base/pages/page-misc.scss';

const InternalServerError = () => {
    // ** Hooks
    const { skin } = useSkin();

    // ** Vars
    const user = getUserData();

    const illustration = skin === 'dark' ? 'not-authorized-dark.svg' : 'not-authorized.svg',
        source = require(`@src/assets/images/pages/${illustration}`).default;
    return (
        <div className="misc-wrapper">
            <Link className="brand-logo" to="/">
                <img src={themeConfig.app.appLogo} alt="logo" height="75px" onError={handleImageError} />
            </Link>
            <div className="misc-inner p-2 p-sm-3">
                <div className="w-100 text-center">
                    <h2 className="mb-1">Something went wrong while verifying your email.</h2>
                    <h2 className="mb-1"></h2>

                    <p className="mb-2">Please try again after some time</p>

                    <img className="img-fluid" src={source} alt="Not authorized page" onError={handleImageError} />
                </div>
            </div>
        </div>
    );
};
export default InternalServerError;
