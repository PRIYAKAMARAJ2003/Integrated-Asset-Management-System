import {
    Card,
    CardContent,
    Typography
} from "@mui/material";

import {

    Line

} from "react-chartjs-2";

import {

    Chart as ChartJS,

    CategoryScale,

    LinearScale,

    PointElement,

    LineElement,

    Title,

    Tooltip,

    Legend

} from "chart.js";

ChartJS.register(

    CategoryScale,

    LinearScale,

    PointElement,

    LineElement,

    Title,

    Tooltip,

    Legend

);

export default function TemperatureChart() {

    const data = {

        labels: [

            "09:00",

            "10:00",

            "11:00",

            "12:00",

            "13:00",

            "14:00"

        ],

        datasets: [

            {

                label: "Temperature",

                data: [

                    68,

                    69,

                    71,

                    70,

                    73,

                    72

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

                    Temperature Trend

                </Typography>

                <Line data={data} />

            </CardContent>

        </Card>

    );

}