// ** Reducers Imports
import navbar from './navbar';
import layout from './layout';
import auth from './authentication';
import users from '../views/Setup/User/store';
import roles from '../views/Setup/Role/store';
import permissions from '../views/Setup/Permission/store';
import profile from '../views/UserProfile/Profile/store';
import rolePermisson from '../views/Setup/Role/Rights/store';
import workflow from '../views/Workflow/Workflows/store';
import categories from '../views/ServiceManagement/Category/store';
import services from '../views/ServiceManagement/Service/store';
import serviceDescriptions from '../views/ServiceManagement/ServiceDescription/store';

const rootReducer = {
    auth,
    navbar,
    layout,
    users,
    roles,
    permissions,
    profile,
    workflow,
    rolePermisson,
    categories,
    services,
    serviceDescriptions
};

export default rootReducer;
