import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import BuildIcon from "@mui/icons-material/Build";
import AssessmentIcon from "@mui/icons-material/Assessment";
import SettingsIcon from "@mui/icons-material/Settings";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";

import { Link } from "react-router-dom";

const drawerWidth = 250;

const menuItems = [

    {
        text: "Dashboard",
        icon: <DashboardIcon />,
        path: "/"
    },

    {
        text: "Assets",
        icon: <PrecisionManufacturingIcon />,
        path: "/assets"
    },

    {
        text: "Live Monitoring",
        icon: <MonitorHeartIcon />,
        path: "/monitor"
    },

    {
        text: "Alerts",
        icon: <WarningAmberIcon />,
        path: "/alerts"
    },

    {
        text: "Maintenance",
        icon: <BuildIcon />,
        path: "/maintenance"
    },

    {
        text: "Reports",
        icon: <AssessmentIcon />,
        path: "/reports"
    },

    {
        text: "AI Predictive Intelligence",
        icon: <AutoAwesomeIcon />,
        path: "/ai-predictive-intelligence"
    },

    {
        text: "Settings",
        icon: <SettingsIcon />,
        path: "/settings"
    }

];

export default function Sidebar() {

    return (

        <Drawer
            variant="permanent"
            sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                    width: drawerWidth,
                    boxSizing: "border-box"
                }
            }}
        >

            <Toolbar>

                <Typography
                    variant="h6"
                    fontWeight="bold"
                >
                    Asset Manager
                </Typography>

            </Toolbar>

            <List>

                {
                    menuItems.map((item) => (

                        <ListItem
                            key={item.text}
                            disablePadding
                        >

                            <ListItemButton
                                component={Link}
                                to={item.path}
                            >

                                <ListItemIcon>

                                    {item.icon}

                                </ListItemIcon>

                                <ListItemText
                                    primary={item.text}
                                />

                            </ListItemButton>

                        </ListItem>

                    ))
                }

            </List>

        </Drawer>

    );

}

// import {
//     Drawer,
//     List,
//     ListItem,
//     ListItemButton,
//     ListItemIcon,
//     ListItemText,
//     Toolbar,
//     Typography
// } from "@mui/material";

// import DashboardIcon from "@mui/icons-material/Dashboard";
// import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
// import MonitorHeartIcon from "@mui/icons-material/MonitorHeart";
// import WarningAmberIcon from "@mui/icons-material/WarningAmber";
// import BuildIcon from "@mui/icons-material/Build";
// import AssessmentIcon from "@mui/icons-material/Assessment";
// import SettingsIcon from "@mui/icons-material/Settings";

// import { Link } from "react-router-dom";

// const drawerWidth = 250;

// const menuItems = [

//     {
//         text: "Dashboard",
//         icon: <DashboardIcon />,
//         path: "/"
//     },

//     {
//         text: "Assets",
//         icon: <PrecisionManufacturingIcon />,
//         path: "/assets"
//     },

//     {
//         text: "Live Monitoring",
//         icon: <MonitorHeartIcon />,
//         path: "/monitor"
//     },

//     {
//         text: "Alerts",
//         icon: <WarningAmberIcon />,
//         path: "/alerts"
//     },

//     {
//         text: "Maintenance",
//         icon: <BuildIcon />,
//         path: "/maintenance"
//     },

//     {
//         text: "Reports",
//         icon: <AssessmentIcon />,
//         path: "/reports"
//     },

//     {
//         text: "Settings",
//         icon: <SettingsIcon />,
//         path: "/settings"
//     }

// ];

// export default function Sidebar() {

//     return (

//         <Drawer
//             variant="permanent"
//             sx={{
//                 width: drawerWidth,
//                 flexShrink: 0,
//                 "& .MuiDrawer-paper": {
//                     width: drawerWidth,
//                     boxSizing: "border-box"
//                 }
//             }}
//         >

//             <Toolbar>

//                 <Typography
//                     variant="h6"
//                     fontWeight="bold"
//                 >
//                     Asset Manager
//                 </Typography>

//             </Toolbar>

//             <List>

//                 {

//                     menuItems.map((item) => (

//                         <ListItem
//                             key={item.text}
//                             disablePadding
//                         >

//                             <ListItemButton
//                                 component={Link}
//                                 to={item.path}
//                             >

//                                 <ListItemIcon>

//                                     {item.icon}

//                                 </ListItemIcon>

//                                 <ListItemText
//                                     primary={item.text}
//                                 />

//                             </ListItemButton>

//                         </ListItem>

//                     ))

//                 }

//             </List>

//         </Drawer>

//     );

// }