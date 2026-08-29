import {
    AppBar,
    Toolbar,
    Typography,
    IconButton,
    Avatar
} from "@mui/material";

import NotificationsIcon from "@mui/icons-material/Notifications";

export default function Header() {

    return (

        <AppBar
            position="fixed"
            sx={{
                ml: "250px",
                width: "calc(100% - 250px)"
            }}
        >

            <Toolbar>

                <Typography
                    variant="h5"
                    sx={{ flexGrow: 1 }}
                >
                    Integrated Asset Management System
                </Typography>

                <IconButton color="inherit">

                    <NotificationsIcon />

                </IconButton>

                <Avatar>

                    A

                </Avatar>

            </Toolbar>

        </AppBar>

    );

}