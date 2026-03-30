import { Circle, Tool } from 'react-feather';

import { permissions } from '@src/utility/permisson';

export default [
    {
        id: 'setup',
        title: 'Setup',
        icon: <Tool size={20} />,
        // dbId: 'c1b7d7c3-5c2a-4a6e-9e89-0c8c1d7b1f07',
        children: [
            {
                id: 'role',
                title: 'Roles',
                icon: <Circle size={12} />,
                navLink: '/setup/role',
                dbId: permissions.Read_Role
            },
            {
                id: 'permission',
                title: 'Permission',
                icon: <Circle size={12} />,
                navLink: '/setup/permission'
            },
            {
                id: 'user',
                title: 'User',
                icon: <Circle size={12} />,
                navLink: '/setup/user',
                dbId: permissions.Read_User
            }
        ]
    }
];
