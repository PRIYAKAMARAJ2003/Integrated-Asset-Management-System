import {

Card,

CardContent,

Typography

} from "@mui/material";

import {

Line

} from "react-chartjs-2";

export default function TelemetryChart({

telemetry

}){

const data={

labels:telemetry.map(x=>x.time),

datasets:[

{

label:"Temperature",

data:telemetry.map(x=>x.temperature)

}

]

};

return(

<Card>

<CardContent>

<Typography variant="h6">

Temperature Trend

</Typography>

<Line data={data}/>

</CardContent>

</Card>

);

}