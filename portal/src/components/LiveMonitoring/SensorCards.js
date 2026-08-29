import {

Grid,

Card,

CardContent,

Typography

} from "@mui/material";

export default function SensorCards({

reading

}){

return(

<Grid container spacing={2}>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography variant="subtitle2">

Temperature

</Typography>

<Typography variant="h4">

{reading.temperature}°C

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography variant="subtitle2">

Power

</Typography>

<Typography variant="h4">

{reading.power}

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography variant="subtitle2">

Fuel

</Typography>

<Typography variant="h4">

{reading.fuel}

</Typography>

</CardContent>

</Card>

</Grid>

<Grid item xs={12} md={3}>

<Card>

<CardContent>

<Typography variant="subtitle2">

Vibration

</Typography>

<Typography variant="h4">

{reading.vibration}

</Typography>

</CardContent>

</Card>

</Grid>

</Grid>

);

}