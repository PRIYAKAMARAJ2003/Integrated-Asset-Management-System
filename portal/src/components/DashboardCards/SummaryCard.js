import {
    Card,
    CardContent,
    Typography
} from "@mui/material";

export default function SummaryCard({

    title,

    value,

    color

}) {

    return (

        <Card
            sx={{
                borderLeft: `6px solid ${color}`,
                height: 120
            }}
        >

            <CardContent>

                <Typography
                    variant="subtitle1"
                >
                    {title}
                </Typography>

                <Typography
                    variant="h3"
                    fontWeight="bold"
                >
                    {value}
                </Typography>

            </CardContent>

        </Card>

    );

}