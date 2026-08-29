import { useState } from "react";

import Layout from "../../components/Layout/Layout";

import alertsData from "../../data/alerts";

import AlertSummaryCards from "../../components/Alerts/AlertSummaryCards";
import AlertFilters from "../../components/Alerts/AlertFilters";
import AlertTable from "../../components/Alerts/AlertTable";
import AlertDetailsDialog from "../../components/Alerts/AlertDetailsDialog";

import { Typography } from "@mui/material";

export default function Alerts() {

    const [alerts, setAlerts] = useState(alertsData);

    const [search, setSearch] = useState("");

    const [severity, setSeverity] = useState("");

    const [status, setStatus] = useState("");

    const [selectedAlert, setSelectedAlert] = useState(null);

    const [dialogOpen, setDialogOpen] = useState(false);

    // -----------------------------------------
    // Open Dialog
    // -----------------------------------------

    const handleViewAlert = (alert) => {

        setSelectedAlert(alert);

        setDialogOpen(true);

    };

    // -----------------------------------------
    // Close Dialog
    // -----------------------------------------

    const handleCloseDialog = () => {

        setDialogOpen(false);

        setSelectedAlert(null);

    };

    // -----------------------------------------
    // Resolve Alert
    // -----------------------------------------

    const handleResolveAlert = (id) => {

        const updatedAlerts = alerts.map((alert) =>

            alert.id === id

                ? {

                    ...alert,

                    status: "Resolved"

                }

                : alert

        );

        setAlerts(updatedAlerts);

        setSelectedAlert({

            ...selectedAlert,

            status: "Resolved"

        });

    };

    // -----------------------------------------
    // Filtering
    // -----------------------------------------

    const filteredAlerts = alerts.filter((alert) => {

        const matchesSearch =

            alert.alertId
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            alert.assetName
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesSeverity =

            severity === ""

            ||

            alert.severity === severity;

        const matchesStatus =

            status === ""

            ||

            alert.status === status;

        return (

            matchesSearch

            &&

            matchesSeverity

            &&

            matchesStatus

        );

    });

    return (

        <Layout>

            <Typography

                variant="h4"

                gutterBottom

            >

                Alerts Management

            </Typography>

            <AlertSummaryCards

                alerts={alerts}

            />

            <AlertFilters

                search={search}

                setSearch={setSearch}

                severity={severity}

                setSeverity={setSeverity}

                status={status}

                setStatus={setStatus}

            />

            <AlertTable

                alerts={filteredAlerts}

                onViewAlert={handleViewAlert}

            />

            <AlertDetailsDialog

                open={dialogOpen}

                alert={selectedAlert}

                onClose={handleCloseDialog}

                onResolve={handleResolveAlert}

            />

        </Layout>

    );

}