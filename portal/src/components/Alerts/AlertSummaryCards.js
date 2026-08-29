import { Grid, Card, CardContent, Typography } from "@mui/material";

export default function AlertSummaryCards({ alerts }) {

    const active = alerts.filter(a => a.status === "Active").length;

    const critical = alerts.filter(a => a.severity === "Critical").length;

    const warning = alerts.filter(a => a.severity === "Warning").length;

    const resolved = alerts.filter(a => a.status === "Resolved").length;

    const cards = [

        {
            title: "Active Alerts",
            value: active,
            color: "#1976d2"
        },

        {
            title: "Critical Alerts",
            value: critical,
            color: "#d32f2f"
        },

        {
            title: "Warning Alerts",
            value: warning,
            color: "#ed6c02"
        },

        {
            title: "Resolved Alerts",
            value: resolved,
            color: "#2e7d32"
        }

    ];

    return (

        <Grid container spacing={3} sx={{ mb: 3 }}>

            {

                cards.map((card) => (

                    <Grid item xs={12} sm={6} md={3} key={card.title}>

                        <Card>

                            <CardContent>

                                <Typography
                                    variant="subtitle2"
                                    color="text.secondary"
                                >

                                    {card.title}

                                </Typography>

                                <Typography
                                    variant="h3"
                                    sx={{
                                        color: card.color,
                                        fontWeight: "bold",
                                        mt: 2
                                    }}
                                >

                                    {card.value}

                                </Typography>

                            </CardContent>

                        </Card>

                    </Grid>

                ))

            }

        </Grid>

    );

}