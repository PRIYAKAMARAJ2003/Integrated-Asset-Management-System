import {

    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Grid,
    Typography,
    Divider

} from "@mui/material";

import AssetStatusChip from "./AssetStatusChip";

export default function AssetDetailsDialog({

    open,

    onClose,

    asset

}) {

    if (!asset) return null;

    return (

        <Dialog

            open={open}

            onClose={onClose}

            fullWidth

            maxWidth="md"

        >

            <DialogTitle>

                Asset Details

            </DialogTitle>

            <DialogContent>

                <Typography
                    variant="h6"
                    gutterBottom
                >

                    Asset Information

                </Typography>

                <Divider sx={{ mb:2 }}/>

                <Grid container spacing={2}>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Asset ID:</strong>

                            {" "}

                            {asset.assetId}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Asset Name:</strong>

                            {" "}

                            {asset.assetName}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Category:</strong>

                            {" "}

                            {asset.category}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Location:</strong>

                            {" "}

                            {asset.location}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Status:</strong>

                        </Typography>

                        <AssetStatusChip

                            status={asset.status}

                        />

                    </Grid>

                </Grid>

                <br/>

                <Typography
                    variant="h6"
                    gutterBottom
                >

                    Sensor Readings

                </Typography>

                <Divider sx={{ mb:2 }}/>

                <Grid container spacing={2}>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Temperature:</strong>

                            {" "}

                            {asset.temperature ?? "-"}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Power:</strong>

                            {" "}

                            {asset.power ?? "-"}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Fuel:</strong>

                            {" "}

                            {asset.fuel ?? "-"}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Vibration:</strong>

                            {" "}

                            {asset.vibration ?? "-"}

                        </Typography>

                    </Grid>

                </Grid>

                <br/>

                <Typography
                    variant="h6"
                    gutterBottom
                >

                    Maintenance Information

                </Typography>

                <Divider sx={{ mb:2 }}/>

                <Typography>

                    Last Service :
                    15-Jan-2026

                </Typography>

                <Typography>

                    Next Service :
                    15-Jul-2026

                </Typography>

                <Typography>

                    Remaining Useful Life :
                    86%

                </Typography>

                <Typography>

                    Predicted Failure Risk :
                    Low

                </Typography>

            </DialogContent>

            <DialogActions>

                <Button

                    variant="contained"

                    onClick={onClose}

                >

                    Close

                </Button>

            </DialogActions>

        </Dialog>

    );

}