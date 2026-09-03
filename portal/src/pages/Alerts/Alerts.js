import { useEffect, useState } from "react";

import Layout from "../../components/Layout/Layout";
import { loadAlerts } from "../../api/alertsService";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Grid,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";

export default function Alerts() {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadAlertData();
    }, []);

    async function loadAlertData() {
        try {
            setLoading(true);
            setError("");

            const result = await loadAlerts();

            setAlerts(result.data);
        } catch (err) {
            console.error(err);

            setError(
                err.message || "Unable to load alerts."
            );
        } finally {
            setLoading(false);
        }
    }

    const criticalCount = alerts.filter(
        (alert) => alert.severity === "Critical"
    ).length;

    const warningCount = alerts.filter(
        (alert) => alert.severity === "Warning"
    ).length;

    const temperatureCount = alerts.filter(
        (alert) => alert.type === "Temperature"
    ).length;

    const anomalyCount = alerts.filter(
        (alert) =>
            alert.type === "Anomaly" ||
            alert.type === "Predictive Failure Risk"
    ).length;

    function getSeverityColor(severity) {
        if (severity === "Critical") {
            return "error";
        }

        if (severity === "Warning") {
            return "warning";
        }

        return "success";
    }

    return (
        <Layout>
            <Box sx={{ p: 3 }}>
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 3
                    }}
                >
                    <Box>
                        <Typography
                            variant="h4"
                            fontWeight="bold"
                        >
                            Alerts Management
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ mt: 1 }}
                        >
                            Monitor sensor, anomaly and predictive
                            maintenance alerts.
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        onClick={loadAlertData}
                        disabled={loading}
                    >
                        Refresh
                    </Button>
                </Box>

                {loading && (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            py: 8
                        }}
                    >
                        <CircularProgress />
                    </Box>
                )}

                {!loading && error && (
                    <Alert severity="error">
                        {error}
                    </Alert>
                )}

                {!loading && !error && (
                    <>
                        <Grid
                            container
                            spacing={2}
                            sx={{ mb: 3 }}
                        >
                            <Grid item xs={12} md={3}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Total Alerts
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {alerts.length}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} md={3}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Critical
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {criticalCount}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} md={3}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Warning
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {warningCount}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} md={3}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Predictive / Anomaly
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {anomalyCount}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>

                        <Card>
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{ mb: 2 }}
                                >
                                    Active Alerts
                                </Typography>

                                {alerts.length === 0 ? (
                                    <Typography color="text.secondary">
                                        No active alerts.
                                    </Typography>
                                ) : (
                                    <TableContainer>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>
                                                        Asset
                                                    </TableCell>

                                                    <TableCell>
                                                        Alert Type
                                                    </TableCell>

                                                    <TableCell>
                                                        Severity
                                                    </TableCell>

                                                    <TableCell>
                                                        Message
                                                    </TableCell>

                                                    <TableCell>
                                                        Value
                                                    </TableCell>
                                                </TableRow>
                                            </TableHead>

                                            <TableBody>
                                                {alerts.map(
                                                    (alert) => (
                                                        <TableRow
                                                            key={
                                                                alert.id
                                                            }
                                                        >
                                                            <TableCell>
                                                                {
                                                                    alert.assetName
                                                                }
                                                            </TableCell>

                                                            <TableCell>
                                                                {
                                                                    alert.type
                                                                }
                                                            </TableCell>

                                                            <TableCell>
                                                                <Chip
                                                                    label={
                                                                        alert.severity
                                                                    }
                                                                    color={getSeverityColor(
                                                                        alert.severity
                                                                    )}
                                                                    size="small"
                                                                />
                                                            </TableCell>

                                                            <TableCell>
                                                                {
                                                                    alert.message
                                                                }
                                                            </TableCell>

                                                            <TableCell>
                                                                {
                                                                    alert.value
                                                                }
                                                            </TableCell>
                                                        </TableRow>
                                                    )
                                                )}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                )}
                            </CardContent>
                        </Card>
                    </>
                )}
            </Box>
        </Layout>
    );
}

// import { useState } from "react";

// import Layout from "../../components/Layout/Layout";

// import alertsData from "../../data/alerts";

// import AlertSummaryCards from "../../components/Alerts/AlertSummaryCards";
// import AlertFilters from "../../components/Alerts/AlertFilters";
// import AlertTable from "../../components/Alerts/AlertTable";
// import AlertDetailsDialog from "../../components/Alerts/AlertDetailsDialog";

// import { Typography } from "@mui/material";

// export default function Alerts() {

//     const [alerts, setAlerts] = useState(alertsData);

//     const [search, setSearch] = useState("");

//     const [severity, setSeverity] = useState("");

//     const [status, setStatus] = useState("");

//     const [selectedAlert, setSelectedAlert] = useState(null);

//     const [dialogOpen, setDialogOpen] = useState(false);

//     // -----------------------------------------
//     // Open Dialog
//     // -----------------------------------------

//     const handleViewAlert = (alert) => {

//         setSelectedAlert(alert);

//         setDialogOpen(true);

//     };

//     // -----------------------------------------
//     // Close Dialog
//     // -----------------------------------------

//     const handleCloseDialog = () => {

//         setDialogOpen(false);

//         setSelectedAlert(null);

//     };

//     // -----------------------------------------
//     // Resolve Alert
//     // -----------------------------------------

//     const handleResolveAlert = (id) => {

//         const updatedAlerts = alerts.map((alert) =>

//             alert.id === id

//                 ? {

//                     ...alert,

//                     status: "Resolved"

//                 }

//                 : alert

//         );

//         setAlerts(updatedAlerts);

//         setSelectedAlert({

//             ...selectedAlert,

//             status: "Resolved"

//         });

//     };

//     // -----------------------------------------
//     // Filtering
//     // -----------------------------------------

//     const filteredAlerts = alerts.filter((alert) => {

//         const matchesSearch =

//             alert.alertId
//                 .toLowerCase()
//                 .includes(search.toLowerCase())

//             ||

//             alert.assetName
//                 .toLowerCase()
//                 .includes(search.toLowerCase());

//         const matchesSeverity =

//             severity === ""

//             ||

//             alert.severity === severity;

//         const matchesStatus =

//             status === ""

//             ||

//             alert.status === status;

//         return (

//             matchesSearch

//             &&

//             matchesSeverity

//             &&

//             matchesStatus

//         );

//     });

//     return (

//         <Layout>

//             <Typography

//                 variant="h4"

//                 gutterBottom

//             >

//                 Alerts Management

//             </Typography>

//             <AlertSummaryCards

//                 alerts={alerts}

//             />

//             <AlertFilters

//                 search={search}

//                 setSearch={setSearch}

//                 severity={severity}

//                 setSeverity={setSeverity}

//                 status={status}

//                 setStatus={setStatus}

//             />

//             <AlertTable

//                 alerts={filteredAlerts}

//                 onViewAlert={handleViewAlert}

//             />

//             <AlertDetailsDialog

//                 open={dialogOpen}

//                 alert={selectedAlert}

//                 onClose={handleCloseDialog}

//                 onResolve={handleResolveAlert}

//             />

//         </Layout>

//     );

// }