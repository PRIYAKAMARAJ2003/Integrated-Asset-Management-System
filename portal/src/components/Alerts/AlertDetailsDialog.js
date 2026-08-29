import {

    Dialog,

    DialogTitle,

    DialogContent,

    DialogActions,

    Button,

    Typography,

    Grid,

    Divider,

    Stack

} from "@mui/material";

import SeverityChip from "./SeverityChip";

import StatusChip from "./StatusChip";

export default function AlertDetailsDialog({

    open,

    alert,

    onClose,

    onResolve

}) {

    if (!alert) return null;

    return (

        <Dialog

            open={open}

            onClose={onClose}

            fullWidth

            maxWidth="md"

        >

            <DialogTitle>

                Alert Details

            </DialogTitle>

            <DialogContent>

                <Typography

                    variant="h6"

                    gutterBottom

                >

                    Alert Information

                </Typography>

                <Divider sx={{ mb:2 }}/>

                <Grid container spacing={2}>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Alert ID:</strong>

                            {" "}

                            {alert.alertId}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Asset:</strong>

                            {" "}

                            {alert.assetName}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Time:</strong>

                            {" "}

                            {alert.time}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Stack direction="row" spacing={2}>

                            <SeverityChip severity={alert.severity}/>

                            <StatusChip status={alert.status}/>

                        </Stack>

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

                            {alert.temperature}

                            °C

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Vibration:</strong>

                            {" "}

                            {alert.vibration}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Power:</strong>

                            {" "}

                            {alert.power}

                        </Typography>

                    </Grid>

                    <Grid item xs={6}>

                        <Typography>

                            <strong>Fuel:</strong>

                            {" "}

                            {alert.fuel}

                        </Typography>

                    </Grid>

                </Grid>

                <br/>

                <Typography

                    variant="h6"

                    gutterBottom

                >

                    Root Cause

                </Typography>

                <Divider sx={{ mb:2 }}/>

                <Typography>

                    {alert.rootCause}

                </Typography>

                <br/>

                <Typography

                    variant="h6"

                    gutterBottom

                >

                    Recommendation

                </Typography>

                <Divider sx={{ mb:2 }}/>

                <Typography>

                    {alert.recommendation}

                </Typography>

            </DialogContent>

            <DialogActions>

                {

                    alert.status === "Active" && (

                        <Button

                            color="success"

                            variant="contained"

                            onClick={() => onResolve(alert.id)}

                        >

                            Resolve Alert

                        </Button>

                    )

                }

                <Button

                    variant="outlined"

                    onClick={onClose}

                >

                    Close

                </Button>

            </DialogActions>

        </Dialog>

    );

}