import Layout from "../../components/Layout/Layout";
import RecentAlertsTable from "../../components/DashboardTables/RecentAlertsTable";
import LatestSensorTable from "../../components/DashboardTables/LatestSensorTable";
import HealthChart from "../../components/DashboardCharts/HealthChart";

import {

    Grid

} from "@mui/material";

import SummaryCard from "../../components/DashboardCards/SummaryCard";

import TemperatureChart from "../../components/DashboardCharts/TemperatureChart";

import CategoryChart from "../../components/DashboardCharts/CategoryChart";

export default function Dashboard() {

    return (

        <Layout>

            <Grid container spacing={3}>

                <Grid item xs={12} md={2.4}>
                    <SummaryCard
                        title="Total Assets"
                        value="48"
                        color="#1976d2"
                    />
                </Grid>

                <Grid item xs={12} md={2.4}>
                    <SummaryCard
                        title="Healthy"
                        value="39"
                        color="green"
                    />
                </Grid>

                <Grid item xs={12} md={2.4}>
                    <SummaryCard
                        title="Warning"
                        value="5"
                        color="orange"
                    />
                </Grid>

                <Grid item xs={12} md={2.4}>
                    <SummaryCard
                        title="Critical"
                        value="2"
                        color="red"
                    />
                </Grid>

                <Grid item xs={12} md={2.4}>
                    <SummaryCard
                        title="Alerts"
                        value="6"
                        color="#9C27B0"
                    />
                </Grid>

                <Grid item xs={12} md={6}>
                    <TemperatureChart />
                </Grid>

                <Grid item xs={12} md={3}>
                    <CategoryChart />
                </Grid>

                <Grid item xs={12} md={3}>
                    <HealthChart />
                </Grid>

                <Grid item xs={12}>
                    <RecentAlertsTable />
                </Grid>

                <Grid item xs={12}>
                    <LatestSensorTable />
                </Grid>

            </Grid>

        </Layout>

    );

}