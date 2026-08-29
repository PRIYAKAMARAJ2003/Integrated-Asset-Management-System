import {

    Grid,

    TextField,

    MenuItem

} from "@mui/material";

export default function AssetFilters({

    search,

    setSearch,

    category,

    setCategory,

    status,

    setStatus

}) {

    return (

        <Grid container spacing={2} sx={{ mb: 3 }}>

            <Grid item xs={12} md={6}>

                <TextField

                    fullWidth

                    label="Search Asset"

                    value={search}

                    onChange={(e) => setSearch(e.target.value)}

                />

            </Grid>

            <Grid item xs={6} md={3}>

                <TextField

                    fullWidth

                    select

                    label="Category"

                    value={category}

                    onChange={(e) => setCategory(e.target.value)}

                >

                    <MenuItem value="">All</MenuItem>

                    <MenuItem value="Machinery">Machinery</MenuItem>

                    <MenuItem value="Vehicle">Vehicle</MenuItem>

                    <MenuItem value="IT Equipment">IT Equipment</MenuItem>

                    <MenuItem value="Facility">Facility</MenuItem>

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

                    <MenuItem value="Healthy">Healthy</MenuItem>

                    <MenuItem value="Warning">Warning</MenuItem>

                    <MenuItem value="Critical">Critical</MenuItem>

                </TextField>

            </Grid>

        </Grid>

    );

}