// ** React Imports
import { Link } from 'react-router-dom';

// ** Reactstrap Imports
import { Button } from 'reactstrap';

// ** Custom Hooks
import { useSkin } from '@hooks/useSkin';

// ** Styles
import '@styles/base/pages/page-misc.scss';

// theme config import
import themeConfig from '@configs/themeConfig';
import { handleImageError } from '@utils';
const Error = () => {
    // ** Hooks
    const { skin } = useSkin();

    const illustration = skin === 'dark' ? 'error-dark.svg' : 'error.svg',
        source = require(`@src/assets/images/pages/${illustration}`).default;
    return (
        <div className="misc-wrapper">
            <a className="brand-logo" href="/">
                <img src={themeConfig.app.appLogo} alt="logo" height={40} width="auto" onError={handleImageError} />
                {/* <h2 className="brand-text text-primary ms-1">{themeConfig.app.appName}</h2> */}
            </a>
            <div className="misc-inner p-2 p-sm-3">
                <div className="w-100 text-center">
                    <h2 className="mb-1">Page Not Found 🕵🏻‍♀️</h2>
                    <p className="mb-2">Oops! 😖 The requested URL was not found on this server.</p>
                    <Button tag={Link} to="/" color="primary" className="btn-sm-block mb-2">
                        Back to home
                    </Button>
                    <img className="img-fluid" src={source} alt="Not authorized page" onError={handleImageError} />
                </div>
            </div>
        </div>
    );
};
export default Error;
