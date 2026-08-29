import { Box, Toolbar } from "@mui/material";

import Sidebar from "../Sidebar/Sidebar";
import Header from "../Header/Header";

export default function Layout({ children }) {

    return (

        <Box sx={{ display: "flex" }}>

            <Header />

            <Sidebar />

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3
                }}
            >

                <Toolbar />

                {children}

            </Box>

        </Box>

    );

}