import { useEffect, useState } from "react";

import Layout from "../../components/Layout/Layout";
import { loadPredictiveData } from "../../api/predictiveService";

import {
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    Grid,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";

export default function Maintenance() {
    const [assets, setAssets] = useState([]);
    const [scheduledMaintenance, setScheduledMaintenance] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [dialogOpen, setDialogOpen] = useState(false);
    const [selectedAsset, setSelectedAsset] = useState(null);

    const [form, setForm] = useState({
        date: "",
        priority: "Medium",
        technician: "",
        notes: ""
    });

    useEffect(() => {
        loadMaintenanceData();
    }, []);

    async function loadMaintenanceData() {
        try {
            setLoading(true);
            setError("");

            const result = await loadPredictiveData();

            setAssets(result.data);
        } catch (err) {
            console.error(err);
            setError(
                err.message || "Unable to load maintenance data."
            );
        } finally {
            setLoading(false);
        }
    }

    const maintenanceRequired = assets.filter(
        (asset) =>
            asset.FailureRisk === "High" ||
            asset.FailureRisk === "Medium"
    );

    const highRiskCount = assets.filter(
        (asset) => asset.FailureRisk === "High"
    ).length;

    function getRiskColor(risk) {
        if (risk === "High") return "error";
        if (risk === "Medium") return "warning";
        if (risk === "Low") return "success";

        return "default";
    }

    function getHealthColor(category) {
        if (category === "Healthy") return "success";
        if (category === "Warning") return "warning";
        if (category === "Critical") return "error";

        return "default";
    }

    function openScheduleDialog(asset) {
        setSelectedAsset(asset);

        setForm({
            date: "",
            priority:
                asset.FailureRisk === "High"
                    ? "High"
                    : asset.FailureRisk === "Medium"
                    ? "Medium"
                    : "Low",
            technician: "",
            notes: asset.RecommendedAction || ""
        });

        setDialogOpen(true);
    }

    function closeDialog() {
        setDialogOpen(false);
        setSelectedAsset(null);
    }

    function handleFormChange(event) {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    }

    function scheduleMaintenance() {
        if (!selectedAsset) return;

        const newMaintenance = {
            id: Date.now(),
            assetId: selectedAsset.AssetID,
            assetName: selectedAsset.AssetName,
            date: form.date,
            priority: form.priority,
            technician: form.technician,
            notes: form.notes
        };

        setScheduledMaintenance((current) => [
            ...current,
            newMaintenance
        ]);

        closeDialog();
    }

    return (
        <Layout>
            <Box sx={{ p: 3 }}>
                <Typography variant="h4" fontWeight="bold">
                    Maintenance Management
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 1, mb: 3 }}
                >
                    Predictive maintenance planning based on asset health
                    and failure risk.
                </Typography>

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
                        <Grid container spacing={2} sx={{ mb: 3 }}>
                            <Grid item xs={12} md={4}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Maintenance Required
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {maintenanceRequired.length}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            High Risk
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {highRiskCount}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} md={4}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Scheduled
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {scheduledMaintenance.length}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>
                        </Grid>

                        <Card sx={{ mb: 3 }}>
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{ mb: 2 }}
                                >
                                    Predictive Maintenance Queue
                                </Typography>

                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>
                                                    Asset
                                                </TableCell>

                                                <TableCell>
                                                    Health
                                                </TableCell>

                                                <TableCell>
                                                    Health Score
                                                </TableCell>

                                                <TableCell>
                                                    RUL
                                                </TableCell>

                                                <TableCell>
                                                    Risk
                                                </TableCell>

                                                <TableCell>
                                                    Recommended Action
                                                </TableCell>

                                                <TableCell>
                                                    Action
                                                </TableCell>
                                            </TableRow>
                                        </TableHead>

                                        <TableBody>
                                            {maintenanceRequired.map(
                                                (asset) => (
                                                    <TableRow
                                                        key={
                                                            asset.AssetID
                                                        }
                                                    >
                                                        <TableCell>
                                                            {
                                                                asset.AssetName
                                                            }
                                                        </TableCell>

                                                        <TableCell>
                                                            <Chip
                                                                label={
                                                                    asset.HealthCategory
                                                                }
                                                                color={getHealthColor(
                                                                    asset.HealthCategory
                                                                )}
                                                                size="small"
                                                            />
                                                        </TableCell>

                                                        <TableCell>
                                                            {
                                                                asset.HealthScore
                                                            }
                                                        </TableCell>

                                                        <TableCell>
                                                            {
                                                                asset.RUL_Days
                                                            }{" "}
                                                            days
                                                        </TableCell>

                                                        <TableCell>
                                                            <Chip
                                                                label={
                                                                    asset.FailureRisk
                                                                }
                                                                color={getRiskColor(
                                                                    asset.FailureRisk
                                                                )}
                                                                size="small"
                                                            />
                                                        </TableCell>

                                                        <TableCell>
                                                            {
                                                                asset.RecommendedAction
                                                            }
                                                        </TableCell>

                                                        <TableCell>
                                                            <Button
                                                                size="small"
                                                                variant="contained"
                                                                onClick={() =>
                                                                    openScheduleDialog(
                                                                        asset
                                                                    )
                                                                }
                                                            >
                                                                Schedule
                                                            </Button>
                                                        </TableCell>
                                                    </TableRow>
                                                )
                                            )}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>

                        <Card>
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{ mb: 2 }}
                                >
                                    Scheduled Maintenance
                                </Typography>

                                {scheduledMaintenance.length === 0 ? (
                                    <Typography color="text.secondary">
                                        No maintenance activities scheduled
                                        yet.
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
                                                        Date
                                                    </TableCell>
                                                    <TableCell>
                                                        Priority
                                                    </TableCell>
                                                    <TableCell>
                                                        Technician
                                                    </TableCell>
                                                    <TableCell>
                                                        Notes
                                                    </TableCell>
                                                </TableRow>
                                            </TableHead>

                                            <TableBody>
                                                {scheduledMaintenance.map(
                                                    (item) => (
                                                        <TableRow
                                                            key={item.id}
                                                        >
                                                            <TableCell>
                                                                {
                                                                    item.assetName
                                                                }
                                                            </TableCell>

                                                            <TableCell>
                                                                {item.date}
                                                            </TableCell>

                                                            <TableCell>
                                                                <Chip
                                                                    label={
                                                                        item.priority
                                                                    }
                                                                    color={getRiskColor(
                                                                        item.priority
                                                                    )}
                                                                    size="small"
                                                                />
                                                            </TableCell>

                                                            <TableCell>
                                                                {
                                                                    item.technician
                                                                }
                                                            </TableCell>

                                                            <TableCell>
                                                                {item.notes}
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

                <Dialog
                    open={dialogOpen}
                    onClose={closeDialog}
                    maxWidth="sm"
                    fullWidth
                >
                    <DialogTitle>
                        Schedule Maintenance
                    </DialogTitle>

                    <DialogContent>
                        {selectedAsset && (
                            <>
                                <Typography sx={{ mb: 2 }}>
                                    Asset:{" "}
                                    <strong>
                                        {selectedAsset.AssetName}
                                    </strong>
                                </Typography>

                                <TextField
                                    fullWidth
                                    type="date"
                                    label="Maintenance Date"
                                    name="date"
                                    value={form.date}
                                    onChange={handleFormChange}
                                    InputLabelProps={{
                                        shrink: true
                                    }}
                                    sx={{ mb: 2 }}
                                />

                                <TextField
                                    fullWidth
                                    select
                                    label="Priority"
                                    name="priority"
                                    value={form.priority}
                                    onChange={handleFormChange}
                                    sx={{ mb: 2 }}
                                >
                                    <MenuItem value="Low">
                                        Low
                                    </MenuItem>

                                    <MenuItem value="Medium">
                                        Medium
                                    </MenuItem>

                                    <MenuItem value="High">
                                        High
                                    </MenuItem>
                                </TextField>

                                <TextField
                                    fullWidth
                                    label="Technician"
                                    name="technician"
                                    value={form.technician}
                                    onChange={handleFormChange}
                                    sx={{ mb: 2 }}
                                />

                                <TextField
                                    fullWidth
                                    multiline
                                    rows={4}
                                    label="Notes"
                                    name="notes"
                                    value={form.notes}
                                    onChange={handleFormChange}
                                />
                            </>
                        )}
                    </DialogContent>

                    <DialogActions>
                        <Button onClick={closeDialog}>
                            Cancel
                        </Button>

                        <Button
                            variant="contained"
                            onClick={scheduleMaintenance}
                        >
                            Schedule
                        </Button>
                    </DialogActions>
                </Dialog>
            </Box>
        </Layout>
    );
}

// import { useState } from "react";

// import Layout from "../../components/Layout/Layout";

// import assets from "../../data/assets";

// import {
//     Grid,
//     Typography,
//     Card,
//     CardContent,
//     Button,
//     Chip,
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogActions,
//     TextField,
//     MenuItem,
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
//     Paper
// } from "@mui/material";

// export default function Maintenance() {

//     const [selectedAsset, setSelectedAsset] = useState(null);

//     const [open, setOpen] = useState(false);

//     const [maintenanceRecords, setMaintenanceRecords] = useState([]);

//     const [formData, setFormData] = useState({
//         date: "",
//         priority: "Medium",
//         technician: "",
//         notes: ""
//     });

//     /*
//      * Temporary predictive values.
//      *
//      * These can later be replaced with the
//      * /api/predictive response.
//      */

//     const predictiveData = assets.map((asset, index) => {

//         const values = [
//             {
//                 healthScore: 88,
//                 health: "Healthy",
//                 rul: 120,
//                 risk: "Low",
//                 recommendation:
//                     "Continue normal monitoring and preventive maintenance."
//             },
//             {
//                 healthScore: 76,
//                 health: "Warning",
//                 rul: 60,
//                 risk: "Medium",
//                 recommendation:
//                     "Schedule preventive maintenance and continue monitoring."
//             },
//             {
//                 healthScore: 45,
//                 health: "Critical",
//                 rul: 14,
//                 risk: "High",
//                 recommendation:
//                     "Schedule immediate maintenance and inspect the equipment."
//             },
//             {
//                 healthScore: 91,
//                 health: "Healthy",
//                 rul: 180,
//                 risk: "Low",
//                 recommendation:
//                     "Continue normal monitoring and preventive maintenance."
//             }
//         ];

//         return {
//             ...asset,
//             ...values[index % values.length]
//         };

//     });

//     const maintenanceRequired = predictiveData.filter(
//         asset =>
//             asset.risk === "High" ||
//             asset.risk === "Medium"
//     );

//     const highRiskCount = predictiveData.filter(
//         asset => asset.risk === "High"
//     ).length;

//     const mediumRiskCount = predictiveData.filter(
//         asset => asset.risk === "Medium"
//     ).length;

//     const scheduledCount = maintenanceRecords.length;

//     function handleOpen(asset) {

//         setSelectedAsset(asset);

//         setFormData({
//             date: "",
//             priority:
//                 asset.risk === "High"
//                     ? "High"
//                     : asset.risk === "Medium"
//                         ? "Medium"
//                         : "Low",
//             technician: "",
//             notes: ""
//         });

//         setOpen(true);

//     }

//     function handleClose() {

//         setOpen(false);

//         setSelectedAsset(null);

//     }

//     function handleChange(event) {

//         const { name, value } = event.target;

//         setFormData(previous => ({
//             ...previous,
//             [name]: value
//         }));

//     }

//     function handleSchedule() {

//         if (!selectedAsset) {
//             return;
//         }

//         const newRecord = {

//             id: Date.now(),

//             assetId: selectedAsset.assetId,

//             assetName: selectedAsset.assetName,

//             date: formData.date,

//             priority: formData.priority,

//             technician: formData.technician,

//             notes: formData.notes,

//             status: "Scheduled"

//         };

//         setMaintenanceRecords(previous => [
//             ...previous,
//             newRecord
//         ]);

//         handleClose();

//     }

//     function getRiskColor(risk) {

//         if (risk === "High") {
//             return "error";
//         }

//         if (risk === "Medium") {
//             return "warning";
//         }

//         return "success";

//     }

//     function getHealthColor(health) {

//         if (health === "Critical") {
//             return "error";
//         }

//         if (health === "Warning") {
//             return "warning";
//         }

//         return "success";

//     }

//     return (

//         <Layout>

//             <Typography
//                 variant="h4"
//                 gutterBottom
//             >
//                 Maintenance Scheduling
//             </Typography>

//             <Typography
//                 variant="body1"
//                 color="text.secondary"
//                 sx={{ mb: 3 }}
//             >
//                 Manage preventive maintenance activities
//                 based on asset health and predictive risk.
//             </Typography>

//             {/* SUMMARY CARDS */}

//             <Grid
//                 container
//                 spacing={3}
//                 sx={{ mb: 3 }}
//             >

//                 <Grid item xs={12} md={4}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 color="text.secondary"
//                             >
//                                 Maintenance Required
//                             </Typography>

//                             <Typography
//                                 variant="h4"
//                             >
//                                 {maintenanceRequired.length}
//                             </Typography>

//                         </CardContent>

//                     </Card>

//                 </Grid>


//                 <Grid item xs={12} md={4}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 color="text.secondary"
//                             >
//                                 High Risk
//                             </Typography>

//                             <Typography
//                                 variant="h4"
//                                 color="error.main"
//                             >
//                                 {highRiskCount}
//                             </Typography>

//                         </CardContent>

//                     </Card>

//                 </Grid>


//                 <Grid item xs={12} md={4}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 color="text.secondary"
//                             >
//                                 Scheduled
//                             </Typography>

//                             <Typography
//                                 variant="h4"
//                                 color="primary"
//                             >
//                                 {scheduledCount}
//                             </Typography>

//                         </CardContent>

//                     </Card>

//                 </Grid>

//             </Grid>


//             {/* MAINTENANCE RECOMMENDATIONS */}

//             <Grid
//                 container
//                 spacing={3}
//             >

//                 <Grid item xs={12}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 variant="h6"
//                                 gutterBottom
//                             >
//                                 Maintenance Recommendations
//                             </Typography>

//                             <TableContainer
//                                 component={Paper}
//                                 elevation={0}
//                             >

//                                 <Table>

//                                     <TableHead>

//                                         <TableRow>

//                                             <TableCell>
//                                                 Asset
//                                             </TableCell>

//                                             <TableCell>
//                                                 Health Score
//                                             </TableCell>

//                                             <TableCell>
//                                                 Health
//                                             </TableCell>

//                                             <TableCell>
//                                                 RUL
//                                             </TableCell>

//                                             <TableCell>
//                                                 Risk
//                                             </TableCell>

//                                             <TableCell>
//                                                 Recommended Action
//                                             </TableCell>

//                                             <TableCell>
//                                                 Action
//                                             </TableCell>

//                                         </TableRow>

//                                     </TableHead>


//                                     <TableBody>

//                                         {maintenanceRequired.map(
//                                             asset => (

//                                                 <TableRow
//                                                     key={asset.assetId}
//                                                 >

//                                                     <TableCell>

//                                                         <Typography
//                                                             fontWeight="bold"
//                                                         >
//                                                             {
//                                                                 asset.assetName
//                                                             }
//                                                         </Typography>

//                                                         <Typography
//                                                             variant="caption"
//                                                             color="text.secondary"
//                                                         >
//                                                             {
//                                                                 asset.assetId
//                                                             }
//                                                         </Typography>

//                                                     </TableCell>


//                                                     <TableCell>

//                                                         {
//                                                             asset.healthScore
//                                                         }

//                                                     </TableCell>


//                                                     <TableCell>

//                                                         <Chip
//                                                             label={
//                                                                 asset.health
//                                                             }
//                                                             color={
//                                                                 getHealthColor(
//                                                                     asset.health
//                                                                 )
//                                                             }
//                                                             size="small"
//                                                         />

//                                                     </TableCell>


//                                                     <TableCell>

//                                                         {
//                                                             asset.rul
//                                                         }{" "}
//                                                         days

//                                                     </TableCell>


//                                                     <TableCell>

//                                                         <Chip
//                                                             label={
//                                                                 asset.risk
//                                                             }
//                                                             color={
//                                                                 getRiskColor(
//                                                                     asset.risk
//                                                                 )
//                                                             }
//                                                             size="small"
//                                                         />

//                                                     </TableCell>


//                                                     <TableCell>

//                                                         {
//                                                             asset.recommendation
//                                                         }

//                                                     </TableCell>


//                                                     <TableCell>

//                                                         <Button
//                                                             variant="contained"
//                                                             size="small"
//                                                             onClick={() =>
//                                                                 handleOpen(
//                                                                     asset
//                                                                 )
//                                                             }
//                                                         >
//                                                             Schedule
//                                                         </Button>

//                                                     </TableCell>

//                                                 </TableRow>

//                                             )
//                                         )}

//                                     </TableBody>

//                                 </Table>

//                             </TableContainer>

//                         </CardContent>

//                     </Card>

//                 </Grid>


//                 {/* SCHEDULED MAINTENANCE */}

//                 <Grid item xs={12}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 variant="h6"
//                                 gutterBottom
//                             >
//                                 Scheduled Maintenance
//                             </Typography>

//                             <TableContainer
//                                 component={Paper}
//                                 elevation={0}
//                             >

//                                 <Table>

//                                     <TableHead>

//                                         <TableRow>

//                                             <TableCell>
//                                                 Asset
//                                             </TableCell>

//                                             <TableCell>
//                                                 Date
//                                             </TableCell>

//                                             <TableCell>
//                                                 Priority
//                                             </TableCell>

//                                             <TableCell>
//                                                 Technician
//                                             </TableCell>

//                                             <TableCell>
//                                                 Notes
//                                             </TableCell>

//                                             <TableCell>
//                                                 Status
//                                             </TableCell>

//                                         </TableRow>

//                                     </TableHead>


//                                     <TableBody>

//                                         {maintenanceRecords.length ===
//                                         0 ? (

//                                             <TableRow>

//                                                 <TableCell
//                                                     colSpan={6}
//                                                     align="center"
//                                                 >
//                                                     No maintenance
//                                                     activities scheduled.
//                                                 </TableCell>

//                                             </TableRow>

//                                         ) : (

//                                             maintenanceRecords.map(
//                                                 record => (

//                                                     <TableRow
//                                                         key={record.id}
//                                                     >

//                                                         <TableCell>
//                                                             {
//                                                                 record.assetName
//                                                             }
//                                                         </TableCell>

//                                                         <TableCell>
//                                                             {record.date}
//                                                         </TableCell>

//                                                         <TableCell>

//                                                             <Chip
//                                                                 label={
//                                                                     record.priority
//                                                                 }
//                                                                 color={
//                                                                     getRiskColor(
//                                                                         record.priority
//                                                                     )
//                                                                 }
//                                                                 size="small"
//                                                             />

//                                                         </TableCell>

//                                                         <TableCell>
//                                                             {
//                                                                 record.technician ||
//                                                                 "-"
//                                                             }
//                                                         </TableCell>

//                                                         <TableCell>
//                                                             {
//                                                                 record.notes ||
//                                                                 "-"
//                                                             }
//                                                         </TableCell>

//                                                         <TableCell>

//                                                             <Chip
//                                                                 label="Scheduled"
//                                                                 color="success"
//                                                                 size="small"
//                                                             />

//                                                         </TableCell>

//                                                     </TableRow>

//                                                 )
//                                             )

//                                         )}

//                                     </TableBody>

//                                 </Table>

//                             </TableContainer>

//                         </CardContent>

//                     </Card>

//                 </Grid>

//             </Grid>


//             {/* SCHEDULE DIALOG */}

//             <Dialog
//                 open={open}
//                 onClose={handleClose}
//                 fullWidth
//                 maxWidth="sm"
//             >

//                 <DialogTitle>
//                     Schedule Maintenance
//                 </DialogTitle>

//                 <DialogContent>

//                     {selectedAsset && (

//                         <Typography
//                             sx={{ mb: 2 }}
//                         >
//                             Asset:{" "}
//                             <strong>
//                                 {selectedAsset.assetName}
//                             </strong>
//                         </Typography>

//                     )}

//                     <TextField
//                         fullWidth
//                         type="date"
//                         label="Maintenance Date"
//                         name="date"
//                         value={formData.date}
//                         onChange={handleChange}
//                         InputLabelProps={{
//                             shrink: true
//                         }}
//                         sx={{ mb: 2 }}
//                     />

//                     <TextField
//                         fullWidth
//                         select
//                         label="Priority"
//                         name="priority"
//                         value={formData.priority}
//                         onChange={handleChange}
//                         sx={{ mb: 2 }}
//                     >

//                         <MenuItem value="High">
//                             High
//                         </MenuItem>

//                         <MenuItem value="Medium">
//                             Medium
//                         </MenuItem>

//                         <MenuItem value="Low">
//                             Low
//                         </MenuItem>

//                     </TextField>

//                     <TextField
//                         fullWidth
//                         label="Technician"
//                         name="technician"
//                         value={formData.technician}
//                         onChange={handleChange}
//                         sx={{ mb: 2 }}
//                     />

//                     <TextField
//                         fullWidth
//                         multiline
//                         rows={4}
//                         label="Maintenance Notes"
//                         name="notes"
//                         value={formData.notes}
//                         onChange={handleChange}
//                     />

//                 </DialogContent>

//                 <DialogActions>

//                     <Button
//                         onClick={handleClose}
//                     >
//                         Cancel
//                     </Button>

//                     <Button
//                         variant="contained"
//                         onClick={handleSchedule}
//                         disabled={!formData.date}
//                     >
//                         Schedule
//                     </Button>

//                 </DialogActions>

//             </Dialog>

//         </Layout>

//     );

// }