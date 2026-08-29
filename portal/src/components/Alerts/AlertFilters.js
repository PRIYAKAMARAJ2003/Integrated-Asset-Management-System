import {

    Grid,

    TextField,

    MenuItem

} from "@mui/material";

export default function AlertFilters({

    search,

    setSearch,

    severity,

    setSeverity,

    status,

    setStatus

}) {

    return (

        <Grid container spacing={2} sx={{ mb: 3 }}>

            <Grid item xs={12} md={6}>

                <TextField

                    fullWidth

                    label="Search Alert"

                    placeholder="Alert ID or Asset Name"

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                />

            </Grid>

            <Grid item xs={6} md={3}>

                <TextField

                    fullWidth

                    select

                    label="Severity"

                    value={severity}

                    onChange={(e) => setSeverity(e.target.value)}

                >

                    <MenuItem value="">All</MenuItem>

                    <MenuItem value="Critical">Critical</MenuItem>

                    <MenuItem value="Warning">Warning</MenuItem>

                </TextField>

            </Grid>

            <Grid item xs={6} md={3}>

                <TextField

                    fullWidth

                    select

                    label="Status"

                    value={status}

                    onChange={(e) => setStatus(e.target.value)}

                >

                    <MenuItem value="">All</MenuItem>

                    <MenuItem value="Active">Active</MenuItem>

                    <MenuItem value="Resolved">Resolved</MenuItem>

                </TextField>

            </Grid>

        </Grid>

    );

}