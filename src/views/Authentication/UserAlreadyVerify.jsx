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

const UserAlreadyVerify = () => {
    // ** Hooks
    const { skin } = useSkin();

    // ** Vars
    const user = getUserData();

    const illustration = skin === 'dark' ? 'not-authorized-dark.svg' : 'not-authorized.svg';
    const source = require(`@src/assets/images/pages/${illustration}`).default;
    return (
        <div className="misc-wrapper">
            <Link className="brand-logo" to="/">
                <img src={themeConfig.app.appLogo} alt="logo" height={40} width="auto" onError={handleImageError} />
            </Link>
            <div className="misc-inner p-2 p-sm-3">
                <div className="w-100 text-center">
                    <h2 className="mb-1">Vendor Already Verified!</h2>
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
export default UserAlreadyVerify;
