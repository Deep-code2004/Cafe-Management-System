import Workflow from '@src/views/Workflow/Workflows/components/Workflow';
import { lazy } from 'react';

const User = lazy(() => import('../../views/Setup/User'));
const UserForm = lazy(() => import('../../views/Setup/User/components/Form'));
const Role = lazy(() => import('../../views/Setup/Role'));

const AllWorkflow=lazy(()=>import('../../views/Workflow/Workflows/components/AllWorkflow'))

const WorkflowRoutes = [
    {
        path: '/workflow/get-workflow',
        element: <AllWorkflow />,
        meta:{
            publicRoute:false,
            restrictedRoute:true   
        }
    },
    {
        path: '/workflow/create-workflow',
        element: <Workflow />,
        meta:{
            publicRoute:false,
            restrictedRoute:true   
        }
    },
    {
        path: '/workflow/update-workflow/:id',
        element: <Workflow />,
        meta:{
            publicRoute:false,
            restrictedRoute:true   
        }
    },
];

export default WorkflowRoutes;
