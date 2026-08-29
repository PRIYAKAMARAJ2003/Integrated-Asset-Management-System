import Dashboard from "./pages/Dashboard/Dashboard";
import Assets from "./pages/Assets/Assets";
import LiveMonitoring from "./pages/LiveMonitoring/LiveMonitoring";
import Alerts from "./pages/Alerts/Alerts";
import Maintenance from "./pages/Maintenance/Maintenance";
import Reports from "./pages/Reports/Reports";
import Settings from "./pages/Settings/Settings";

const routes = [

    {

        path: "/",

        element: <Dashboard />

    },

    {

        path: "/assets",

        element: <Assets />

    },

    {

        path: "/monitor",

        element: <LiveMonitoring />

    },

    {

        path: "/alerts",

        element: <Alerts />

    },

    {

        path: "/maintenance",

        element: <Maintenance />

    },

    {

        path: "/reports",

        element: <Reports />

    },

    {

        path: "/settings",

        element: <Settings />

    }

];

export default routes;