// ** Vertical Menu Components
import VerticalNavMenuLink from './VerticalNavMenuLink';
import VerticalNavMenuGroup from './VerticalNavMenuGroup';
import VerticalNavMenuSectionHeader from './VerticalNavMenuSectionHeader';

// ** Utils
import { resolveVerticalNavMenuItemComponent as resolveNavItemComponent } from '@layouts/utils';
import { useSelector } from 'react-redux';

const VerticalMenuNavItems = (props) => {
    // ** Components Object
    const Components = {
        VerticalNavMenuLink,
        VerticalNavMenuGroup,
        VerticalNavMenuSectionHeader
    };

    const authState = useSelector((state) => state?.auth);
    
    const canView = (id) => {
        if (!id) return true;
        
        // Find permissions ID array regardless of nesting structure after login vs page reload
        const permissionsArray = authState?.userData?.permissionsId || authState?.userData?.userData?.permissionsId || [];
        
        return permissionsArray.includes(String(id));
    };

    // ** Render Nav Menu Items
    const RenderNavItems = props.items.map((item, index) => {
        console.log('vertical nav items');

        const TagName = Components[resolveNavItemComponent(item)];

        if (item.children) {
            if (item?.dbId) {
                return canView(item?.dbId) && <TagName item={item} index={index} key={item.id} {...props} />;
            }
            return <TagName item={item} index={index} key={item.id} {...props} />;
        }

        if (item?.dbId) {
            return canView(item?.dbId) && <TagName key={item.id || item.header} item={item} {...props} />;
        }
        return <TagName key={item.id || item.header} item={item} {...props} />;
    });

    return RenderNavItems;
};

export default VerticalMenuNavItems;
