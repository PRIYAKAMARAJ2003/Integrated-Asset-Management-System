import { useState } from "react";

import Layout from "../../components/Layout/Layout";

import assets from "../../data/assets";
import telemetry from "../../data/telemetry";

import AssetSelector from "../../components/LiveMonitoring/AssetSelector";
import SensorCards from "../../components/LiveMonitoring/SensorCards";
import TelemetryChart from "../../components/LiveMonitoring/TelemetryChart";
import TelemetryTable from "../../components/LiveMonitoring/TelemetryTable";
import ConnectionStatus from "../../components/LiveMonitoring/ConnectionStatus";

import {

Grid,

Typography

} from "@mui/material";

export default function LiveMonitoring(){

const [selected,setSelected]=useState(

assets[0].assetId

);

const currentAsset=

assets.find(

a=>a.assetId===selected

);

return(

<Layout>

<Typography

variant="h4"

gutterBottom

>

Live Monitoring

</Typography>

<Grid container spacing={3}>

<Grid item xs={12}>

<ConnectionStatus/>

</Grid>

<Grid item xs={12}>

<AssetSelector

assets={assets}

selected={selected}

setSelected={setSelected}

/>

</Grid>

<Grid item xs={12}>

<SensorCards

reading={currentAsset}

/>

</Grid>

<Grid item xs={12}>

<TelemetryChart

telemetry={telemetry}

/>

</Grid>

<Grid item xs={12}>

<TelemetryTable

telemetry={telemetry}

/>

</Grid>

</Grid>

</Layout>

);

}