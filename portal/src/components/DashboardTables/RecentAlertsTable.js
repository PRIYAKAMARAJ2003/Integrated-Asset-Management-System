import {
    Card,
    CardContent,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Chip
} from "@mui/material";

const alerts = [

    {
        id: 1,
        asset: "Excavator-01",
        alert: "High Temperature",
        status: "Critical"
    },

    {
        id: 2,
        asset: "Truck-04",
        alert: "Low Fuel",
        status: "Warning"
    },

    {
        id: 3,
        asset: "Server-02",
        alert: "Power Spike",
        status: "Warning"
    },

    {
        id: 4,
        asset: "Generator-01",
        alert: "High Vibration",
        status: "Critical"
    }

];

export default function RecentAlertsTable() {

    return (

        <Card>

            <CardContent>

                <Typography
                    variant="h6"
                    gutterBottom
                >
                    Recent Alerts
                </Typography>

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>Asset</TableCell>

                            <TableCell>Alert</TableCell>

                            <TableCell>Status</TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {

                            alerts.map((row) => (

                                <TableRow key={row.id}>

                                    <TableCell>

                                        {row.asset}

                                    </TableCell>

                                    <TableCell>

                                        {row.alert}

                                    </TableCell>

                                    <TableCell>

                                        <Chip

                                            label={row.status}

                                            color={
                                                row.status === "Critical"
                                                    ? "error"
                                                    : "warning"
                                            }

                                        />

                                    </TableCell>

                                </TableRow>

                            ))

                        }

                    </TableBody>

                </Table>

            </CardContent>

        </Card>

    );

}