import {

Card,

CardContent,

Typography,

Table,

TableHead,

TableRow,

TableCell,

TableBody

} from "@mui/material";

export default function TelemetryTable({

telemetry

}){

return(

<Card>

<CardContent>

<Typography variant="h6">

Latest Telemetry

</Typography>

<Table>

<TableHead>

<TableRow>

<TableCell>Time</TableCell>

<TableCell>Temperature</TableCell>

<TableCell>Vibration</TableCell>

<TableCell>Power</TableCell>

<TableCell>Fuel</TableCell>

</TableRow>

</TableHead>

<TableBody>

{

telemetry.map((row,index)=>(

<TableRow key={index}>

<TableCell>{row.time}</TableCell>

<TableCell>{row.temperature}</TableCell>

<TableCell>{row.vibration}</TableCell>

<TableCell>{row.power}</TableCell>

<TableCell>{row.fuel}</TableCell>

</TableRow>

))

}

</TableBody>

</Table>

</CardContent>

</Card>

);

}