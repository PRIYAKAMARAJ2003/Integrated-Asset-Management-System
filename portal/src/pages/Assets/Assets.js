import { useState } from "react";

import Layout from "../../components/Layout/Layout";

import assetsData from "../../data/assets";

import AssetFilters from "../../components/Assets/AssetFilters";
import AssetTable from "../../components/Assets/AssetTable";
import AssetDetailsDialog from "../../components/Assets/AssetDetailsDialog";

import { Typography } from "@mui/material";

export default function Assets() {

    // -----------------------------
    // State Variables
    // -----------------------------

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("");

    const [status, setStatus] = useState("");

    const [selectedAsset, setSelectedAsset] = useState(null);

    const [dialogOpen, setDialogOpen] = useState(false);

    // -----------------------------
    // Row Click
    // -----------------------------

    const handleSelectAsset = (asset) => {

        setSelectedAsset(asset);

        setDialogOpen(true);

    };

    // -----------------------------
    // Close Dialog
    // -----------------------------

    const handleCloseDialog = () => {

        setDialogOpen(false);

    };

    // -----------------------------
    // Filter Assets
    // -----------------------------

    const filteredAssets = assetsData.filter((asset) => {

        const matchesSearch =

            asset.assetName
                .toLowerCase()
                .includes(search.toLowerCase())

            ||

            asset.assetId
                .toLowerCase()
                .includes(search.toLowerCase());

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

    // -----------------------------
    // Page
    // -----------------------------

    return (

        <Layout>

            <Typography
                variant="h4"
                gutterBottom
            >

                Asset Management

            </Typography>

            <AssetFilters

                search={search}

                setSearch={setSearch}

                category={category}

                setCategory={setCategory}

                status={status}

                setStatus={setStatus}

            />

            <AssetTable

                assets={filteredAssets}

                onSelectAsset={handleSelectAsset}

            />

            <AssetDetailsDialog

                open={dialogOpen}

                onClose={handleCloseDialog}

                asset={selectedAsset}

            />

        </Layout>

    );

}