import { useEffect, useState } from "react";

import Layout from "../../components/Layout/Layout";
import { loadPredictiveData } from "../../api/predictiveService";

import {
    Alert,
    Box,
    Card,
    CardContent,
    CircularProgress,
    Grid,
    LinearProgress,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";

export default function Reports() {
    const [assets, setAssets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadReportData();
    }, []);

    async function loadReportData() {
        try {
            setLoading(true);

            const result = await loadPredictiveData();

            setAssets(result.data);
        } catch (err) {
            console.error(err);
            setError(
                err.message || "Unable to load report data."
            );
        } finally {
            setLoading(false);
        }
    }

    const healthy = assets.filter(
        (asset) => asset.HealthCategory === "Healthy"
    ).length;

    const warning = assets.filter(
        (asset) => asset.HealthCategory === "Warning"
    ).length;

    const critical = assets.filter(
        (asset) => asset.HealthCategory === "Critical"
    ).length;

    const highRisk = assets.filter(
        (asset) => asset.FailureRisk === "High"
    ).length;

    const averageHealth =
        assets.length > 0
            ? (
                  assets.reduce(
                      (sum, asset) =>
                          sum + Number(asset.HealthScore || 0),
                      0
                  ) / assets.length
              ).toFixed(2)
            : 0;

    const averageTemperature =
        assets.length > 0
            ? (
                  assets.reduce(
                      (sum, asset) =>
                          sum + Number(asset.Temperature || 0),
                      0
                  ) / assets.length
              ).toFixed(2)
            : 0;

    const averageVibration =
        assets.length > 0
            ? (
                  assets.reduce(
                      (sum, asset) =>
                          sum + Number(asset.Vibration || 0),
                      0
                  ) / assets.length
              ).toFixed(2)
            : 0;

    const averagePower =
        assets.length > 0
            ? (
                  assets.reduce(
                      (sum, asset) =>
                          sum + Number(asset.Power || 0),
                      0
                  ) / assets.length
              ).toFixed(2)
            : 0;

    return (
        <Layout>
            <Box sx={{ p: 3 }}>
                <Typography variant="h4" fontWeight="bold">
                    Reports
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mt: 1, mb: 3 }}
                >
                    Asset health, predictive risk and sensor analytics.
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
                            <Grid item xs={12} sm={6} md={2}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Total
                                        </Typography>
                                        <Typography variant="h4">
                                            {assets.length}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} sm={6} md={2}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Healthy
                                        </Typography>
                                        <Typography variant="h4">
                                            {healthy}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} sm={6} md={2}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Warning
                                        </Typography>
                                        <Typography variant="h4">
                                            {warning}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} sm={6} md={2}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Critical
                                        </Typography>
                                        <Typography variant="h4">
                                            {critical}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} sm={6} md={2}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            High Risk
                                        </Typography>
                                        <Typography variant="h4">
                                            {highRisk}
                                        </Typography>
                                    </CardContent>
                                </Card>
                            </Grid>

                            <Grid item xs={12} sm={6} md={2}>
                                <Card>
                                    <CardContent>
                                        <Typography color="text.secondary">
                                            Avg Health
                                        </Typography>
                                        <Typography variant="h4">
                                            {averageHealth}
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
                                    Asset Health Report
                                </Typography>

                                {assets.map((asset) => (
                                    <Box
                                        key={asset.AssetID}
                                        sx={{ mb: 2 }}
                                    >
                                        <Box
                                            sx={{
                                                display: "flex",
                                                justifyContent:
                                                    "space-between"
                                            }}
                                        >
                                            <Typography>
                                                {asset.AssetName}
                                            </Typography>

                                            <Typography fontWeight="bold">
                                                {asset.HealthScore}
                                            </Typography>
                                        </Box>

                                        <LinearProgress
                                            variant="determinate"
                                            value={asset.HealthScore}
                                        />
                                    </Box>
                                ))}
                            </CardContent>
                        </Card>

                        <Card sx={{ mb: 3 }}>
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{ mb: 2 }}
                                >
                                    Predictive Risk Report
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
                                                    RUL
                                                </TableCell>

                                                <TableCell>
                                                    Failure Risk
                                                </TableCell>

                                                <TableCell>
                                                    Anomaly
                                                </TableCell>
                                            </TableRow>
                                        </TableHead>

                                        <TableBody>
                                            {assets.map((asset) => (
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
                                                        {
                                                            asset.FailureRisk
                                                        }
                                                    </TableCell>

                                                    <TableCell>
                                                        {
                                                            asset.AnomalyStatus
                                                        }
                                                    </TableCell>
                                                </TableRow>
                                            ))}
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
                                    Sensor Summary
                                </Typography>

                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>
                                                    Metric
                                                </TableCell>

                                                <TableCell>
                                                    Average
                                                </TableCell>
                                            </TableRow>
                                        </TableHead>

                                        <TableBody>
                                            <TableRow>
                                                <TableCell>
                                                    Temperature
                                                </TableCell>

                                                <TableCell>
                                                    {
                                                        averageTemperature
                                                    }
                                                </TableCell>
                                            </TableRow>

                                            <TableRow>
                                                <TableCell>
                                                    Vibration
                                                </TableCell>

                                                <TableCell>
                                                    {averageVibration}
                                                </TableCell>
                                            </TableRow>

                                            <TableRow>
                                                <TableCell>
                                                    Power
                                                </TableCell>

                                                <TableCell>
                                                    {averagePower}
                                                </TableCell>
                                            </TableRow>
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </CardContent>
                        </Card>
                    </>
                )}
            </Box>
        </Layout>
    );
}

// import { useMemo } from "react";

// import Layout from "../../components/Layout/Layout";

// import assets from "../../data/assets";

// import {
//     Grid,
//     Typography,
//     Card,
//     CardContent,
//     Chip,
//     Table,
//     TableBody,
//     TableCell,
//     TableContainer,
//     TableHead,
//     TableRow,
//     Paper,
//     LinearProgress
// } from "@mui/material";

// export default function Reports() {

//     /*
//      * Temporary predictive values.
//      * These will later come directly from
//      * the predictive API.
//      */

//     const predictiveData = assets.map((asset, index) => {

//         const values = [
//             {
//                 healthScore: 88,
//                 health: "Healthy",
//                 rul: 120,
//                 risk: "Low",
//                 anomaly: "Normal",
//                 temperature: 72.5,
//                 vibration: 2.1,
//                 power: 85.4
//             },
//             {
//                 healthScore: 76,
//                 health: "Warning",
//                 rul: 60,
//                 risk: "Medium",
//                 anomaly: "Warning",
//                 temperature: 78.2,
//                 vibration: 3.4,
//                 power: 82.3
//             },
//             {
//                 healthScore: 45,
//                 health: "Critical",
//                 rul: 14,
//                 risk: "High",
//                 anomaly: "Anomaly",
//                 temperature: 85.7,
//                 vibration: 6.2,
//                 power: 96.4
//             },
//             {
//                 healthScore: 91,
//                 health: "Healthy",
//                 rul: 180,
//                 risk: "Low",
//                 anomaly: "Normal",
//                 temperature: 67,
//                 vibration: 1.5,
//                 power: 71.1
//             }
//         ];

//         return {
//             ...asset,
//             ...values[index % values.length]
//         };

//     });

//     const totalAssets = predictiveData.length;

//     const healthyCount = predictiveData.filter(
//         asset => asset.health === "Healthy"
//     ).length;

//     const warningCount = predictiveData.filter(
//         asset => asset.health === "Warning"
//     ).length;

//     const criticalCount = predictiveData.filter(
//         asset => asset.health === "Critical"
//     ).length;

//     const highRiskCount = predictiveData.filter(
//         asset => asset.risk === "High"
//     ).length;

//     const averageHealthScore = useMemo(() => {

//         if (predictiveData.length === 0) {
//             return 0;
//         }

//         const total = predictiveData.reduce(
//             (sum, asset) =>
//                 sum + asset.healthScore,
//             0
//         );

//         return (
//             total / predictiveData.length
//         ).toFixed(1);

//     }, [predictiveData]);

//     const averageTemperature = useMemo(() => {

//         if (predictiveData.length === 0) {
//             return 0;
//         }

//         const total = predictiveData.reduce(
//             (sum, asset) =>
//                 sum + asset.temperature,
//             0
//         );

//         return (
//             total / predictiveData.length
//         ).toFixed(1);

//     }, [predictiveData]);

//     const averageVibration = useMemo(() => {

//         if (predictiveData.length === 0) {
//             return 0;
//         }

//         const total = predictiveData.reduce(
//             (sum, asset) =>
//                 sum + asset.vibration,
//             0
//         );

//         return (
//             total / predictiveData.length
//         ).toFixed(2);

//     }, [predictiveData]);

//     const averagePower = useMemo(() => {

//         if (predictiveData.length === 0) {
//             return 0;
//         }

//         const total = predictiveData.reduce(
//             (sum, asset) =>
//                 sum + asset.power,
//             0
//         );

//         return (
//             total / predictiveData.length
//         ).toFixed(1);

//     }, [predictiveData]);

//     function getHealthColor(health) {

//         if (health === "Critical") {
//             return "error";
//         }

//         if (health === "Warning") {
//             return "warning";
//         }

//         return "success";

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

//     return (

//         <Layout>

//             <Typography
//                 variant="h4"
//                 gutterBottom
//             >
//                 Reports
//             </Typography>

//             <Typography
//                 variant="body1"
//                 color="text.secondary"
//                 sx={{ mb: 3 }}
//             >
//                 Asset health, sensor and predictive
//                 maintenance reports.
//             </Typography>


//             {/* SUMMARY */}

//             <Grid
//                 container
//                 spacing={3}
//                 sx={{ mb: 3 }}
//             >

//                 <Grid item xs={12} sm={6} md={4}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 color="text.secondary"
//                             >
//                                 Total Assets
//                             </Typography>

//                             <Typography variant="h4">
//                                 {totalAssets}
//                             </Typography>

//                         </CardContent>

//                     </Card>

//                 </Grid>


//                 <Grid item xs={12} sm={6} md={4}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 color="text.secondary"
//                             >
//                                 Healthy
//                             </Typography>

//                             <Typography
//                                 variant="h4"
//                                 color="success.main"
//                             >
//                                 {healthyCount}
//                             </Typography>

//                         </CardContent>

//                     </Card>

//                 </Grid>


//                 <Grid item xs={12} sm={6} md={4}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 color="text.secondary"
//                             >
//                                 Warning
//                             </Typography>

//                             <Typography
//                                 variant="h4"
//                                 color="warning.main"
//                             >
//                                 {warningCount}
//                             </Typography>

//                         </CardContent>

//                     </Card>

//                 </Grid>


//                 <Grid item xs={12} sm={6} md={4}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 color="text.secondary"
//                             >
//                                 Critical
//                             </Typography>

//                             <Typography
//                                 variant="h4"
//                                 color="error.main"
//                             >
//                                 {criticalCount}
//                             </Typography>

//                         </CardContent>

//                     </Card>

//                 </Grid>


//                 <Grid item xs={12} sm={6} md={4}>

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


//                 <Grid item xs={12} sm={6} md={4}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 color="text.secondary"
//                             >
//                                 Average Health Score
//                             </Typography>

//                             <Typography variant="h4">
//                                 {averageHealthScore}
//                             </Typography>

//                         </CardContent>

//                     </Card>

//                 </Grid>

//             </Grid>


//             {/* ASSET HEALTH REPORT */}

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
//                                 Asset Health Report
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
//                                                 Category
//                                             </TableCell>

//                                             <TableCell>
//                                                 Health Score
//                                             </TableCell>

//                                             <TableCell>
//                                                 Health
//                                             </TableCell>

//                                             <TableCell>
//                                                 Temperature
//                                             </TableCell>

//                                             <TableCell>
//                                                 Vibration
//                                             </TableCell>

//                                             <TableCell>
//                                                 Power
//                                             </TableCell>

//                                         </TableRow>

//                                     </TableHead>


//                                     <TableBody>

//                                         {predictiveData.map(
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
//                                                             asset.category
//                                                         }
//                                                     </TableCell>

//                                                     <TableCell>

//                                                         <Typography
//                                                             fontWeight="bold"
//                                                         >
//                                                             {
//                                                                 asset.healthScore
//                                                             }
//                                                         </Typography>

//                                                         <LinearProgress
//                                                             variant="determinate"
//                                                             value={
//                                                                 asset.healthScore
//                                                             }
//                                                             sx={{
//                                                                 mt: 1,
//                                                                 width: 100
//                                                             }}
//                                                         />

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
//                                                             asset.temperature
//                                                         }{" "}
//                                                         °C
//                                                     </TableCell>

//                                                     <TableCell>
//                                                         {
//                                                             asset.vibration
//                                                         }
//                                                     </TableCell>

//                                                     <TableCell>
//                                                         {
//                                                             asset.power
//                                                         }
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


//                 {/* PREDICTIVE REPORT */}

//                 <Grid item xs={12}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 variant="h6"
//                                 gutterBottom
//                             >
//                                 Predictive Risk Report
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
//                                                 RUL
//                                             </TableCell>

//                                             <TableCell>
//                                                 Failure Risk
//                                             </TableCell>

//                                             <TableCell>
//                                                 Anomaly
//                                             </TableCell>

//                                         </TableRow>

//                                     </TableHead>


//                                     <TableBody>

//                                         {predictiveData.map(
//                                             asset => (

//                                                 <TableRow
//                                                     key={asset.assetId}
//                                                 >

//                                                     <TableCell>
//                                                         {
//                                                             asset.assetName
//                                                         }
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

//                                                         <Chip
//                                                             label={
//                                                                 asset.anomaly
//                                                             }
//                                                             color={
//                                                                 asset.anomaly ===
//                                                                 "Anomaly"
//                                                                     ? "error"
//                                                                     : asset.anomaly ===
//                                                                         "Warning"
//                                                                         ? "warning"
//                                                                         : "success"
//                                                             }
//                                                             size="small"
//                                                         />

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


//                 {/* SENSOR SUMMARY */}

//                 <Grid item xs={12}>

//                     <Card>

//                         <CardContent>

//                             <Typography
//                                 variant="h6"
//                                 gutterBottom
//                             >
//                                 Sensor Summary
//                             </Typography>

//                             <Grid
//                                 container
//                                 spacing={3}
//                             >

//                                 <Grid item xs={12} md={4}>

//                                     <Typography
//                                         color="text.secondary"
//                                     >
//                                         Average Temperature
//                                     </Typography>

//                                     <Typography variant="h5">
//                                         {averageTemperature} °C
//                                     </Typography>

//                                 </Grid>


//                                 <Grid item xs={12} md={4}>

//                                     <Typography
//                                         color="text.secondary"
//                                     >
//                                         Average Vibration
//                                     </Typography>

//                                     <Typography variant="h5">
//                                         {averageVibration}
//                                     </Typography>

//                                 </Grid>


//                                 <Grid item xs={12} md={4}>

//                                     <Typography
//                                         color="text.secondary"
//                                     >
//                                         Average Power
//                                     </Typography>

//                                     <Typography variant="h5">
//                                         {averagePower}
//                                     </Typography>

//                                 </Grid>

//                             </Grid>

//                         </CardContent>

//                     </Card>

//                 </Grid>

//             </Grid>

//         </Layout>

//     );

// }