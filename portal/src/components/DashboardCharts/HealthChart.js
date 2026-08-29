import {
    Card,
    CardContent,
    Typography
} from "@mui/material";

import {
    Doughnut
} from "react-chartjs-2";

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js";

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend
);

export default function HealthChart() {

    const data = {

        labels: [

            "Healthy",
            "Warning",
            "Critical"

        ],

        datasets: [

            {

                data: [

                    39,
                    5,
                    2

                ],

                backgroundColor: [

                    "#4CAF50",
                    "#FFC107",
                    "#F44336"

                ]

            }

        ]

    };

    return (

        <Card>

            <CardContent>

                <Typography
                    variant="h6"
                    gutterBottom
                >
                    Asset Health Overview
                </Typography>

                <Doughnut data={data} />

            </CardContent>

        </Card>

    );

}