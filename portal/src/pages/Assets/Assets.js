import { useEffect, useState } from "react";

import Layout from "../../components/Layout/Layout";

import AssetFilters from "../../components/Assets/AssetFilters";
import AssetTable from "../../components/Assets/AssetTable";
import AssetDetailsDialog from "../../components/Assets/AssetDetailsDialog";

import {
    Typography,
    Alert,
    CircularProgress,
    Box
} from "@mui/material";

import { loadAssets } from "../../api/assetService";


export default function Assets() {

    // -------------------------------------------------------
    // State Variables
    // -------------------------------------------------------

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("");

    const [status, setStatus] = useState("");

    const [selectedAsset, setSelectedAsset] = useState(null);

    const [dialogOpen, setDialogOpen] = useState(false);

    const [assets, setAssets] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [dataSource, setDataSource] = useState("");


    // -------------------------------------------------------
    // Load Assets
    // -------------------------------------------------------

    useEffect(() => {

        async function fetchAssets() {

            try {

                setLoading(true);

                setError("");

                const result = await loadAssets();


                // ------------------------------------------------
                // Normalize API / Mock Data
                // ------------------------------------------------

                const normalizedAssets = result.data.map(
                    (asset, index) => {

                        const assetId =
                            asset.AssetID ??
                            asset.assetId ??
                            `ASSET-${index + 1}`;


                        return {

                            /*
                             * IMPORTANT:
                             * MUI DataGrid requires a unique "id"
                             * property for every row.
                             */
                            id: assetId,

                            assetId: assetId,

                            assetName:
                                asset.AssetName ??
                                asset.assetName ??
                                "",

                            category:
                                asset.Category ??
                                asset.category ??
                                "",

                            status:
                                asset.Status ??
                                asset.status ??
                                "N",

                            temperature:
                                asset.Temperature ??
                                asset.temperature ??
                                null,

                            vibration:
                                asset.Vibration ??
                                asset.vibration ??
                                null,

                            power:
                                asset.Power ??
                                asset.power ??
                                null,

                            fuel:
                                asset.Fuel ??
                                asset.fuel ??
                                null,

                            gpsLatitude:
                                asset.GPSLatitude ??
                                asset.gpsLatitude ??
                                null,

                            gpsLongitude:
                                asset.GPSLongitude ??
                                asset.gpsLongitude ??
                                null,

                            timestamp:
                                asset.Timestamp ??
                                asset.timestamp ??
                                null,

                            sensorId:
                                asset.SensorID ??
                                asset.sensorId ??
                                null,

                            fault:
                                asset.Fault ??
                                asset.fault ??
                                null

                        };

                    }
                );


                setAssets(normalizedAssets);

                setDataSource(result.source);


            } catch (err) {

                console.error(
                    "Failed to load assets:",
                    err
                );

                setError(
                    "Unable to load asset information."
                );

            } finally {

                setLoading(false);

            }

        }


        fetchAssets();

    }, []);


    // -------------------------------------------------------
    // Row Click
    // -------------------------------------------------------

    const handleSelectAsset = (asset) => {

        setSelectedAsset(asset);

        setDialogOpen(true);

    };


    // -------------------------------------------------------
    // Close Dialog
    // -------------------------------------------------------

    const handleCloseDialog = () => {

        setDialogOpen(false);

        setSelectedAsset(null);

    };


    // -------------------------------------------------------
    // Filter Assets
    // -------------------------------------------------------

    const filteredAssets = assets.filter((asset) => {

        const searchValue =
            search.toLowerCase().trim();


        const matchesSearch =

            asset.assetName
                .toLowerCase()
                .includes(searchValue)

            ||

            asset.assetId
                .toLowerCase()
                .includes(searchValue);


        const matchesCategory =

            category === ""

            ||

            asset.category === category;


        const matchesStatus =

            status === ""

            ||

            asset.status === status;


        return (

            matchesSearch

            &&

            matchesCategory

            &&

            matchesStatus

        );

    });


    // -------------------------------------------------------
    // Loading Screen
    // -------------------------------------------------------

    if (loading) {

        return (

            <Layout>

                <Typography
                    variant="h4"
                    gutterBottom
                >

                    Asset Management

                </Typography>


                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 2,
                        mt: 4
                    }}
                >

                    <CircularProgress size={24} />

                    <Typography>

                        Loading assets...

                    </Typography>

                </Box>

            </Layout>

        );

    }


    // -------------------------------------------------------
    // Error Screen
    // -------------------------------------------------------

    if (error && assets.length === 0) {

        return (

            <Layout>

                <Typography
                    variant="h4"
                    gutterBottom
                >

                    Asset Management

                </Typography>


                <Alert
                    severity="error"
                    sx={{ mt: 2 }}
                >

                    {error}

                </Alert>

            </Layout>

        );

    }


    // -------------------------------------------------------
    // Main Page
    // -------------------------------------------------------

    return (

        <Layout>

            {/* ------------------------------------------------
                Page Header
            ------------------------------------------------ */}

            <Typography
                variant="h4"
                gutterBottom
            >

                Asset Management

            </Typography>


            {/* ------------------------------------------------
                Data Source
            ------------------------------------------------ */}

            <Typography
                variant="body2"
                color="text.secondary"
                sx={{ mb: 2 }}
            >

                Data Source:{" "}

                <strong>

                    {dataSource === "api"
                        ? "Azure Function API"
                        : "Sample Data"}

                </strong>

            </Typography>


            {/* ------------------------------------------------
                API Warning
            ------------------------------------------------ */}

            {error && (

                <Alert
                    severity="warning"
                    sx={{ mb: 2 }}
                >

                    Azure API is currently unavailable.
                    Sample data is being displayed.

                </Alert>

            )}


            {/* ------------------------------------------------
                Filters
            ------------------------------------------------ */}

            <AssetFilters

                search={search}

                setSearch={setSearch}

                category={category}

                setCategory={setCategory}

                status={status}

                setStatus={setStatus}

            />


            {/* ------------------------------------------------
                Asset Table
            ------------------------------------------------ */}

            <AssetTable

                assets={filteredAssets}

                onSelectAsset={handleSelectAsset}

            />


            {/* ------------------------------------------------
                Asset Details Dialog
            ------------------------------------------------ */}

            <AssetDetailsDialog

                open={dialogOpen}

                onClose={handleCloseDialog}

                asset={selectedAsset}

            />

        </Layout>

    );

}

// import { useState } from "react";

// import Layout from "../../components/Layout/Layout";

// import assetsData from "../../data/assets";

// import AssetFilters from "../../components/Assets/AssetFilters";
// import AssetTable from "../../components/Assets/AssetTable";
// import AssetDetailsDialog from "../../components/Assets/AssetDetailsDialog";

// import { Typography } from "@mui/material";

// export default function Assets() {

//     // -----------------------------
//     // State Variables
//     // -----------------------------

//     const [search, setSearch] = useState("");

//     const [category, setCategory] = useState("");

//     const [status, setStatus] = useState("");

//     const [selectedAsset, setSelectedAsset] = useState(null);

//     const [dialogOpen, setDialogOpen] = useState(false);

//     const [assets, setAssets] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState("");
//     const [dataSource, setDataSource] = useState("");

//     // -----------------------------
//     // Row Click
//     // -----------------------------

//     const handleSelectAsset = (asset) => {

//         setSelectedAsset(asset);

//         setDialogOpen(true);

//     };

//     // -----------------------------
//     // Close Dialog
//     // -----------------------------

//     const handleCloseDialog = () => {

//         setDialogOpen(false);

//     };

//     // -----------------------------
//     // Filter Assets
//     // -----------------------------

//     const filteredAssets = assetsData.filter((asset) => {

//         const matchesSearch =

//             asset.assetName
//                 .toLowerCase()
//                 .includes(search.toLowerCase())

//             ||

//             asset.assetId
//                 .toLowerCase()
//                 .includes(search.toLowerCase());

//         const matchesCategory =

//             category === ""

//             ||

//             asset.category === category;

//         const matchesStatus =

//             status === ""

//             ||

//             asset.status === status;

//         return (

//             matchesSearch

//             &&

//             matchesCategory

//             &&

//             matchesStatus

//         );

//     });

//     // -----------------------------
//     // Page
//     // -----------------------------

//     return (

//         <Layout>

//             <Typography
//                 variant="h4"
//                 gutterBottom
//             >

//                 Asset Management

//             </Typography>

//             <AssetFilters

//                 search={search}

//                 setSearch={setSearch}

//                 category={category}

//                 setCategory={setCategory}

//                 status={status}

//                 setStatus={setStatus}

//             />

//             <AssetTable

//                 assets={filteredAssets}

//                 onSelectAsset={handleSelectAsset}

//             />

//             <AssetDetailsDialog

//                 open={dialogOpen}

//                 onClose={handleCloseDialog}

//                 asset={selectedAsset}

//             />

//         </Layout>

//     );

// }