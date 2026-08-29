import {

    Card,

    CardContent,

    Typography

} from "@mui/material";

import {

    Bar

} from "react-chartjs-2";

import {

    Chart as ChartJS,

    CategoryScale,

    LinearScale,

    BarElement,

    Title,

    Tooltip,

    Legend

} from "chart.js";

ChartJS.register(

    CategoryScale,

    LinearScale,

    BarElement,

    Title,

    Tooltip,

    Legend

);

export default function CategoryChart() {

    const data = {

        labels: [

            "Machinery",

            "Vehicle",

            "IT",

            "Facility"

        ],

        datasets: [

            {

                label: "Assets",

                data: [

                    18,

                    10,

                    12,

                    8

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

                    Assets by Category

                </Typography>

                <Bar data={data} />

            </CardContent>

        </Card>

    );

}