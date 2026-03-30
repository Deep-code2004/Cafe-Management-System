// ** React Imports
import { Link } from 'react-router-dom';

// ** Reactstrap Imports
import { Button } from 'reactstrap';

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin';

// ** Utils
import { getUserData, handleImageError } from '@utils';

// ** Styles
import '@styles/base/pages/page-misc.scss';

// theme config import
import themeConfig from '@configs/themeConfig';

const NotAuthorized = () => {
    // ** Hooks
    const { skin } = useSkin();

    // ** Vars
    const user = getUserData();

    const illustration = skin === 'dark' ? 'not-authorized-dark.svg' : 'not-authorized.svg',
        source = require(`@src/assets/images/pages/${illustration}`).default;
    return (
        <div className="misc-wrapper">
            <Link className="brand-logo" to="/">
                <img src={themeConfig.app.appLogo} alt="logo" height={40} width="auto" onError={handleImageError} />
                {/* <h2 className="brand-text text-primary ms-1">{themeConfig.app.appName}</h2> */}
            </Link>
            <div className="misc-inner p-2 p-sm-3">
                <div className="w-100 text-center">
                    <h2 className="mb-1">You are not authorized! 🔐</h2>
                    <p className="mb-2">
                        The Webtrends Marketing Lab website in IIS uses the default IUSR account credentials to access the web pages it
                        serves.
                    </p>
                    <Button tag={Link} color="primary" className="btn-sm-block mb-1" to={user ? '/dashboard' : '/'}>
                        Back to Home
                    </Button>
                    <img className="img-fluid" src={source} alt="Not authorized page" onError={handleImageError} />
                </div>
            </div>
        </div>
    );
};
export default NotAuthorized;
