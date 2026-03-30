import { Circle, Server } from 'react-feather';

export default [
    {
        id: 'service-management',
        title: 'Service Management',
        icon: <Server size={20} />,
        children: [
            {
                id: 'category',
                title: 'Categories',
                icon: <Circle size={12} />,
                navLink: '/setup/service-management/category'
            },
            {
                id: 'service',
                title: 'Services',
                icon: <Circle size={12} />,
                navLink: '/setup/service-management/service'
            },
            {
                id: 'service-descriptions',
                title: 'Service Descriptions',
                icon: <Circle size={12} />,
                navLink: '/setup/service-management/service-descriptions'
            }
        ]
    }
];
