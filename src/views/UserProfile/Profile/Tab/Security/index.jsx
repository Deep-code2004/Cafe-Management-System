// ** React Imports
import { Fragment } from 'react';

// ** Demo Components
import Form from './component/Form';

// ** Styles
import '@styles/react/libs/tables/react-dataTable-component.scss';

const Tables = ({ isProfile = false }) => {
    return (
        <Fragment>
            <Form isProfile={isProfile} />
        </Fragment>
    );
};

export default Tables;
