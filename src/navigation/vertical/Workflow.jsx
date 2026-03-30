import { Circle, Tool } from 'react-feather';

export default [
    {
        id: 'workflow',
        title: 'Workflow',
        icon: <i class="bi bi-diagram-3"/>,
        dbId: 'c1b7d7c3-5c2a-4a6e-9e89-0c8c1d7b1f13', // workflow read
        children: [
            {
                id: 'workflows',
                title: 'Workflows',
                icon: <Circle size={12} />,
                navLink: '/workflow/get-workflow'
            }
        ]
    }
];
