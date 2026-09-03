import { useEffect, useState } from "react";

import Layout from "../../components/Layout/Layout";
import { loadPredictiveData } from "../../api/predictiveService";
import { getAIAnalysis } from "../../api/aiApi";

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
    LinearProgress,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";

export default function AIPredictiveIntelligence() {

    const [assets, setAssets] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedAsset, setSelectedAsset] = useState(null);
    const [dialogOpen, setDialogOpen] = useState(false);

    // AI states
    const [aiLoading, setAiLoading] = useState(false);
    const [aiResult, setAiResult] = useState(null);
    const [aiError, setAiError] = useState("");

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {

        try {

            setLoading(true);
            setError("");

            const result = await loadPredictiveData();

            if (!result.data || result.data.length === 0) {
                throw new Error(
                    "No predictive data was returned."
                );
            }

            setAssets(result.data);

        } catch (err) {

            console.error(err);

            setError(
                err.message ||
                "Unable to load predictive data."
            );

        } finally {

            setLoading(false);
        }
    }

    /*
     * ============================================================
     * GEMINI AI ANALYSIS
     * ============================================================
     */

    async function analyzeWithAI(asset) {

        try {

            setAiLoading(true);
            setAiError("");
            setAiResult(null);

            const result = await getAIAnalysis(
                asset.AssetID
            );

            console.log(
                "Gemini AI Response:",
                result
            );

            setAiResult(result);

        } catch (err) {

            console.error(
                "Gemini AI analysis failed:",
                err
            );

            setAiError(
                err.message ||
                "Unable to generate AI analysis."
            );

        } finally {

            setAiLoading(false);
        }
    }

    const totalAssets = assets.length;

    const healthyAssets = assets.filter(
        (asset) =>
            asset.HealthCategory === "Healthy"
    ).length;

    const warningAssets = assets.filter(
        (asset) =>
            asset.HealthCategory === "Warning"
    ).length;

    const criticalAssets = assets.filter(
        (asset) =>
            asset.HealthCategory === "Critical"
    ).length;

    const highRiskAssets = assets.filter(
        (asset) =>
            asset.FailureRisk === "High"
    ).length;

    const averageHealth =
        assets.length > 0
            ? (
                  assets.reduce(
                      (total, asset) =>
                          total +
                          Number(
                              asset.HealthScore || 0
                          ),
                      0
                  ) / assets.length
              ).toFixed(1)
            : 0;

    function getHealthColor(category) {

        if (category === "Healthy") {
            return "success";
        }

        if (category === "Warning") {
            return "warning";
        }

        if (category === "Critical") {
            return "error";
        }

        return "default";
    }

    function getRiskColor(risk) {

        if (risk === "Low") {
            return "success";
        }

        if (risk === "Medium") {
            return "warning";
        }

        if (risk === "High") {
            return "error";
        }

        return "default";
    }

    function getAnomalyColor(status) {

        if (status === "Anomaly") {
            return "error";
        }

        if (status === "Warning") {
            return "warning";
        }

        return "success";
    }

    function openDetails(asset) {

        setSelectedAsset(asset);

        setDialogOpen(true);

    }

    function closeDetails() {

        setDialogOpen(false);

        setSelectedAsset(null);

    }

    return (

        <Layout>

            <Box sx={{ p: 3 }}>

                {/* ==================================================
                    PAGE HEADER
                ================================================== */}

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
                            AI Predictive Intelligence
                        </Typography>

                        <Typography
                            variant="body1"
                            color="text.secondary"
                            sx={{ mt: 1 }}
                        >
                            AI-powered asset health, anomaly
                            detection and predictive maintenance
                            insights.
                        </Typography>

                    </Box>

                    <Button
                        variant="contained"
                        onClick={loadData}
                        disabled={loading}
                    >
                        Refresh
                    </Button>

                </Box>


                {/* ==================================================
                    LOADING
                ================================================== */}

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


                {/* ==================================================
                    ERROR
                ================================================== */}

                {!loading && error && (

                    <Alert
                        severity="error"
                        sx={{ mb: 3 }}
                    >
                        {error}
                    </Alert>

                )}


                {/* ==================================================
                    MAIN CONTENT
                ================================================== */}

                {!loading && !error && (

                    <>

                        {/* ==================================================
                            SUMMARY CARDS
                        ================================================== */}

                        <Grid
                            container
                            spacing={2}
                            sx={{ mb: 3 }}
                        >

                            <Grid
                                item
                                xs={12}
                                sm={6}
                                md={2.4}
                            >

                                <Card>

                                    <CardContent>

                                        <Typography
                                            color="text.secondary"
                                        >
                                            Total Assets
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {totalAssets}
                                        </Typography>

                                    </CardContent>

                                </Card>

                            </Grid>


                            <Grid
                                item
                                xs={12}
                                sm={6}
                                md={2.4}
                            >

                                <Card>

                                    <CardContent>

                                        <Typography
                                            color="text.secondary"
                                        >
                                            Healthy
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {healthyAssets}
                                        </Typography>

                                    </CardContent>

                                </Card>

                            </Grid>


                            <Grid
                                item
                                xs={12}
                                sm={6}
                                md={2.4}
                            >

                                <Card>

                                    <CardContent>

                                        <Typography
                                            color="text.secondary"
                                        >
                                            Warning
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {warningAssets}
                                        </Typography>

                                    </CardContent>

                                </Card>

                            </Grid>


                            <Grid
                                item
                                xs={12}
                                sm={6}
                                md={2.4}
                            >

                                <Card>

                                    <CardContent>

                                        <Typography
                                            color="text.secondary"
                                        >
                                            Critical
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {criticalAssets}
                                        </Typography>

                                    </CardContent>

                                </Card>

                            </Grid>


                            <Grid
                                item
                                xs={12}
                                sm={6}
                                md={2.4}
                            >

                                <Card>

                                    <CardContent>

                                        <Typography
                                            color="text.secondary"
                                        >
                                            High Risk
                                        </Typography>

                                        <Typography
                                            variant="h4"
                                            fontWeight="bold"
                                        >
                                            {highRiskAssets}
                                        </Typography>

                                    </CardContent>

                                </Card>

                            </Grid>

                        </Grid>


                        {/* ==================================================
                            AI FLEET INSIGHT
                        ================================================== */}

                        <Card sx={{ mb: 3 }}>

                            <CardContent>

                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{ mb: 2 }}
                                >
                                    AI Fleet Insight
                                </Typography>

                                <Typography>

                                    The current fleet has an
                                    average health score of{" "}

                                    <strong>
                                        {averageHealth}
                                    </strong>

                                    . There are{" "}

                                    <strong>
                                        {highRiskAssets}
                                    </strong>

                                    {" "}high-risk asset(s)
                                    requiring attention.

                                </Typography>

                            </CardContent>

                        </Card>


                        {/* ==================================================
                            FLEET HEALTH
                        ================================================== */}

                        <Card sx={{ mb: 3 }}>

                            <CardContent>

                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{ mb: 2 }}
                                >
                                    Fleet Health Overview
                                </Typography>

                                {assets.map(
                                    (asset) => (

                                        <Box
                                            key={asset.AssetID}
                                            sx={{ mb: 2 }}
                                        >

                                            <Box
                                                sx={{
                                                    display: "flex",
                                                    justifyContent:
                                                        "space-between",
                                                    mb: 0.5
                                                }}
                                            >

                                                <Typography>
                                                    {
                                                        asset.AssetName
                                                    }
                                                </Typography>

                                                <Typography
                                                    fontWeight="bold"
                                                >
                                                    {
                                                        asset.HealthScore
                                                    }
                                                </Typography>

                                            </Box>

                                            <LinearProgress
                                                variant="determinate"
                                                value={
                                                    Number(
                                                        asset.HealthScore
                                                    )
                                                }
                                            />

                                        </Box>

                                    )
                                )}

                            </CardContent>

                        </Card>


                        {/* ==================================================
                            ANOMALY DETECTION
                        ================================================== */}

                        <Card sx={{ mb: 3 }}>

                            <CardContent>

                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{ mb: 2 }}
                                >
                                    Anomaly Detection
                                </Typography>

                                <Grid
                                    container
                                    spacing={2}
                                >

                                    {assets.map(
                                        (asset) => (

                                            <Grid
                                                item
                                                xs={12}
                                                sm={6}
                                                md={3}
                                                key={
                                                    asset.AssetID
                                                }
                                            >

                                                <Card
                                                    variant="outlined"
                                                >

                                                    <CardContent>

                                                        <Typography
                                                            fontWeight="bold"
                                                        >
                                                            {
                                                                asset.AssetName
                                                            }
                                                        </Typography>

                                                        <Chip
                                                            label={
                                                                asset.AnomalyStatus
                                                            }
                                                            color={getAnomalyColor(
                                                                asset.AnomalyStatus
                                                            )}
                                                            size="small"
                                                            sx={{
                                                                mt: 1
                                                            }}
                                                        />

                                                        <Typography
                                                            variant="body2"
                                                            sx={{
                                                                mt: 1
                                                            }}
                                                        >
                                                            Anomalies
                                                            detected:{" "}

                                                            {
                                                                asset.AnomalyCount
                                                            }

                                                        </Typography>

                                                    </CardContent>

                                                </Card>

                                            </Grid>

                                        )
                                    )}

                                </Grid>

                            </CardContent>

                        </Card>


                        {/* ==================================================
                            PREDICTIVE ASSET ANALYSIS
                        ================================================== */}

                        <Card sx={{ mb: 3 }}>

                            <CardContent>

                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{ mb: 2 }}
                                >
                                    Predictive Asset Analysis
                                </Typography>

                                <TableContainer>

                                    <Table>

                                        <TableHead>

                                            <TableRow>

                                                <TableCell>
                                                    Asset
                                                </TableCell>

                                                <TableCell>
                                                    Health Score
                                                </TableCell>

                                                <TableCell>
                                                    Health
                                                </TableCell>

                                                <TableCell>
                                                    Anomaly
                                                </TableCell>

                                                <TableCell>
                                                    RUL
                                                </TableCell>

                                                <TableCell>
                                                    Failure Risk
                                                </TableCell>

                                                <TableCell>
                                                    Action
                                                </TableCell>

                                            </TableRow>

                                        </TableHead>


                                        <TableBody>

                                            {assets.map(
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
                                                            {
                                                                asset.HealthScore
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

                                                            <Chip
                                                                label={
                                                                    asset.AnomalyStatus
                                                                }
                                                                color={getAnomalyColor(
                                                                    asset.AnomalyStatus
                                                                )}
                                                                size="small"
                                                            />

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

                                                            <Box
                                                                sx={{
                                                                    display:
                                                                        "flex",
                                                                    gap: 1
                                                                }}
                                                            >

                                                                {/* Existing View button */}

                                                                <Button
                                                                    size="small"
                                                                    variant="outlined"
                                                                    onClick={() =>
                                                                        openDetails(
                                                                            asset
                                                                        )
                                                                    }
                                                                >
                                                                    View
                                                                </Button>


                                                                {/* NEW AI BUTTON */}

                                                                <Button
                                                                    size="small"
                                                                    variant="contained"
                                                                    onClick={() =>
                                                                        analyzeWithAI(
                                                                            asset
                                                                        )
                                                                    }
                                                                    disabled={
                                                                        aiLoading
                                                                    }
                                                                >
                                                                    {aiLoading
                                                                        ? "Analyzing..."
                                                                        : "AI Analyze"}
                                                                </Button>

                                                            </Box>

                                                        </TableCell>

                                                    </TableRow>

                                                )
                                            )}

                                        </TableBody>

                                    </Table>

                                </TableContainer>

                            </CardContent>

                        </Card>


                        {/* ==================================================
                            AI RESULT
                        ================================================== */}

                        {aiLoading && (

                            <Card sx={{ mb: 3 }}>

                                <CardContent>

                                    <Box
                                        sx={{
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 2
                                        }}
                                    >

                                        <CircularProgress
                                            size={28}
                                        />

                                        <Typography>
                                            Gemini AI is analyzing
                                            the selected asset...
                                        </Typography>

                                    </Box>

                                </CardContent>

                            </Card>

                        )}


                        {/* ==================================================
                            AI ERROR
                        ================================================== */}

                        {aiError && (

                            <Alert
                                severity="error"
                                sx={{ mb: 3 }}
                            >
                                {aiError}
                            </Alert>

                        )}


                        {/* ==================================================
                            GEMINI AI RESULT
                        ================================================== */}

                        {aiResult && !aiError && (

                            <Card
                                sx={{
                                    mb: 3
                                }}
                            >

                                <CardContent>

                                    <Typography
                                        variant="h6"
                                        fontWeight="bold"
                                        sx={{ mb: 2 }}
                                    >
                                        Gemini AI Analysis
                                    </Typography>


                                    <Typography
                                        variant="subtitle1"
                                        fontWeight="bold"
                                    >
                                        Asset
                                    </Typography>

                                    <Typography
                                        sx={{ mb: 2 }}
                                    >
                                        {
                                            aiResult.AssetName
                                        }
                                    </Typography>


                                    <Grid
                                        container
                                        spacing={2}
                                        sx={{ mb: 2 }}
                                    >

                                        <Grid
                                            item
                                            xs={12}
                                            md={4}
                                        >

                                            <Typography
                                                color="text.secondary"
                                            >
                                                Risk Level
                                            </Typography>

                                            <Chip
                                                label={
                                                    aiResult
                                                        .ai_analysis
                                                        ?.risk_level ||
                                                    "N/A"
                                                }
                                                color={getRiskColor(
                                                    aiResult
                                                        .ai_analysis
                                                        ?.risk_level
                                                )}
                                                sx={{ mt: 1 }}
                                            />

                                        </Grid>


                                        <Grid
                                            item
                                            xs={12}
                                            md={4}
                                        >

                                            <Typography
                                                color="text.secondary"
                                            >
                                                Predicted Failure
                                            </Typography>

                                            <Typography
                                                fontWeight="bold"
                                                sx={{ mt: 1 }}
                                            >
                                                {
                                                    aiResult
                                                        .ai_analysis
                                                        ?.predicted_failure_window ||
                                                    "N/A"
                                                }
                                            </Typography>

                                        </Grid>


                                        <Grid
                                            item
                                            xs={12}
                                            md={4}
                                        >

                                            <Typography
                                                color="text.secondary"
                                            >
                                                Confidence Score
                                            </Typography>

                                            <Typography
                                                fontWeight="bold"
                                                sx={{ mt: 1 }}
                                            >
                                                {
                                                    aiResult
                                                        .ai_analysis
                                                        ?.confidence_score !==
                                                    undefined
                                                        ? `${(
                                                              Number(
                                                                  aiResult
                                                                      .ai_analysis
                                                                      .confidence_score
                                                              ) * 100
                                                          ).toFixed(1)}%`
                                                        : "N/A"
                                                }
                                            </Typography>

                                        </Grid>

                                    </Grid>


                                    <Box
                                        sx={{
                                            p: 2,
                                            mb: 2,
                                            border:
                                                "1px solid #ddd",
                                            borderRadius: 1
                                        }}
                                    >

                                        <Typography
                                            fontWeight="bold"
                                        >
                                            Recommended Action
                                        </Typography>

                                        <Typography
                                            sx={{ mt: 1 }}
                                        >
                                            {
                                                aiResult
                                                    .ai_analysis
                                                    ?.recommended_action ||
                                                "No recommendation returned."
                                            }
                                        </Typography>

                                    </Box>


                                    <Box
                                        sx={{
                                            p: 2,
                                            border:
                                                "1px solid #ddd",
                                            borderRadius: 1
                                        }}
                                    >

                                        <Typography
                                            fontWeight="bold"
                                        >
                                            AI Narrative Summary
                                        </Typography>

                                        <Typography
                                            sx={{ mt: 1 }}
                                        >
                                            {
                                                aiResult
                                                    .ai_analysis
                                                    ?.narrative_summary ||
                                                "No AI summary returned."
                                            }
                                        </Typography>

                                    </Box>

                                </CardContent>

                            </Card>

                        )}


                        {/* ==================================================
                            AI MAINTENANCE RECOMMENDATIONS
                        ================================================== */}

                        <Card>

                            <CardContent>

                                <Typography
                                    variant="h6"
                                    fontWeight="bold"
                                    sx={{ mb: 2 }}
                                >
                                    AI Maintenance Recommendations
                                </Typography>

                                {assets.map(
                                    (asset) => (

                                        <Box
                                            key={
                                                asset.AssetID
                                            }
                                            sx={{
                                                p: 2,
                                                mb: 2,
                                                border:
                                                    "1px solid #ddd",
                                                borderRadius: 1
                                            }}
                                        >

                                            <Typography
                                                fontWeight="bold"
                                            >
                                                {
                                                    asset.AssetName
                                                }
                                            </Typography>

                                            <Typography
                                                sx={{ mt: 1 }}
                                            >
                                                {
                                                    asset.RecommendedAction
                                                }
                                            </Typography>

                                        </Box>

                                    )
                                )}

                            </CardContent>

                        </Card>

                    </>

                )}


                {/* ==================================================
                    DETAILS DIALOG
                ================================================== */}

                <Dialog
                    open={dialogOpen}
                    onClose={closeDetails}
                    maxWidth="sm"
                    fullWidth
                >

                    <DialogTitle>
                        Predictive Asset Details
                    </DialogTitle>

                    <DialogContent>

                        {selectedAsset && (

                            <Box sx={{ pt: 1 }}>

                                <Typography>
                                    <strong>
                                        Asset:
                                    </strong>{" "}
                                    {
                                        selectedAsset.AssetName
                                    }
                                </Typography>


                                <Typography
                                    sx={{ mt: 1 }}
                                >
                                    <strong>
                                        Category:
                                    </strong>{" "}
                                    {
                                        selectedAsset.Category
                                    }
                                </Typography>


                                <Typography
                                    sx={{ mt: 1 }}
                                >
                                    <strong>
                                        Health Score:
                                    </strong>{" "}
                                    {
                                        selectedAsset.HealthScore
                                    }
                                </Typography>


                                <Typography
                                    sx={{ mt: 1 }}
                                >
                                    <strong>
                                        Temperature:
                                    </strong>{" "}
                                    {
                                        selectedAsset.Temperature
                                    }
                                </Typography>


                                <Typography
                                    sx={{ mt: 1 }}
                                >
                                    <strong>
                                        Vibration:
                                    </strong>{" "}
                                    {
                                        selectedAsset.Vibration
                                    }
                                </Typography>


                                <Typography
                                    sx={{ mt: 1 }}
                                >
                                    <strong>
                                        Power:
                                    </strong>{" "}
                                    {
                                        selectedAsset.Power
                                    }
                                </Typography>


                                <Typography
                                    sx={{ mt: 1 }}
                                >
                                    <strong>
                                        Fuel:
                                    </strong>{" "}
                                    {
                                        selectedAsset.Fuel
                                    }
                                </Typography>


                                <Typography
                                    sx={{ mt: 1 }}
                                >
                                    <strong>
                                        RUL:
                                    </strong>{" "}
                                    {
                                        selectedAsset.RUL_Days
                                    }{" "}
                                    days
                                </Typography>


                                <Typography
                                    sx={{ mt: 1 }}
                                >
                                    <strong>
                                        Failure Risk:
                                    </strong>{" "}
                                    {
                                        selectedAsset.FailureRisk
                                    }
                                </Typography>


                                <Typography
                                    sx={{ mt: 2 }}
                                >
                                    <strong>
                                        Recommended Action:
                                    </strong>
                                </Typography>


                                <Typography
                                    sx={{ mt: 1 }}
                                >
                                    {
                                        selectedAsset.RecommendedAction
                                    }
                                </Typography>

                            </Box>

                        )}

                    </DialogContent>


                    <DialogActions>

                        <Button
                            onClick={closeDetails}
                        >
                            Close
                        </Button>

                    </DialogActions>

                </Dialog>

            </Box>

        </Layout>

    );
}