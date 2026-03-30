import { Fragment } from 'react';
import Helmet from 'react-helmet';
import CategoryTable from './components/CategoryTable';

const CategoryView = () => {
    return (
        <Fragment>
            <Helmet>
                <title>Service Categories</title>
            </Helmet>
            <CategoryTable />
        </Fragment>
    );
};

export default CategoryView;
