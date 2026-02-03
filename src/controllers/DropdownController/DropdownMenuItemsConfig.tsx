import type { DropdownMenuItemType } from "../../types/components/DropdownMenuItem"

export const dropdownMenuItems : ( isActive : boolean) => DropdownMenuItemType[] = (isSidebarVisible) => ([
    {
        id: "account",
        label: "Account",
        startIcon: <span>👤</span>
    },
    {
        id: "notifications",
        label: "Notification",
        startIcon: <span>🔔</span>,
    },
    {
        id: "billing",
        label: "Billing",
        startIcon: <span>💳</span>,
        isDisabled : true
    },
    {
        id: "showSidebar",
        label: "Show Sidebar",
        startIcon: <span>📂</span>,
        isActive: isSidebarVisible
    },
    
    {
        id: "theme",
        label: "Theme",
        startIcon: <span>🎨</span>,
        endIcon: <span>▶</span>,
        subMenu : [
            {
                id: "light",
                label: "Light",
                startIcon: <span>☀️</span>,
            },
            {
                id: "dark",
                label: "Dark",
                startIcon:  <span>🌙</span>,
            }
        ]
    },
    {
        id: "signOut",
        label: "Sign Out",
        startIcon: <span>🚪</span>,
        className: "dropdown-menu-item-danger"
    },
]);