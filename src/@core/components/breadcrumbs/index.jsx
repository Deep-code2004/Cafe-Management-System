// ** React Imports
import { Link } from 'react-router-dom';

// ** Third Party Components
import Proptypes from 'prop-types';

// ** Reactstrap Imports
import { Breadcrumb, BreadcrumbItem } from 'reactstrap';

const BreadCrumbs = (props) => {
    // ** Props
    const { breadCrumbTitle, breadCrumbParent, breadCrumbParent2, breadCrumbParent3, breadCrumbActive, rightComponent } = props;

    return (
        <div className="content-header row">
            <div className="content-header-left col-md-6 col-12 my-auto">
                <div className="row breadcrumbs-top">
                    <div className="col-12">
                        {breadCrumbTitle ? <h2 className="content-header-title float-start mb-0">{breadCrumbTitle}</h2> : ''}
                        <div className="breadcrumb-wrapper vs-breadcrumbs d-sm-block d-none col-12">
                            <Breadcrumb>
                                <BreadcrumbItem tag="li">
                                    <Link to="/">Home</Link>
                                </BreadcrumbItem>
                                {breadCrumbParent ? (
                                    <BreadcrumbItem tag="li" className="text-primary">
                                        {breadCrumbParent}
                                    </BreadcrumbItem>
                                ) : (
                                    ''
                                )}
                                {breadCrumbParent2 ? (
                                    <BreadcrumbItem tag="li" className="text-primary">
                                        {breadCrumbParent2}
                                    </BreadcrumbItem>
                                ) : (
                                    ''
                                )}
                                {breadCrumbParent3 ? (
                                    <BreadcrumbItem tag="li" className="text-primary">
                                        {breadCrumbParent3}
                                    </BreadcrumbItem>
                                ) : (
                                    ''
                                )}
                                <BreadcrumbItem tag="li" active>
                                    {breadCrumbActive}
                                </BreadcrumbItem>
                            </Breadcrumb>
                        </div>
                    </div>
                </div>
            </div>
            <div className="content-header-right text-md-end col-md-6 col-12 d-md-block mt-md-0  mt-1">
                {rightComponent && rightComponent}
            </div>
        </div>
    );
};
export default BreadCrumbs;

// ** PropTypes
BreadCrumbs.propTypes = {
    breadCrumbTitle: Proptypes.string.isRequired,
    breadCrumbActive: Proptypes.string.isRequired
};
