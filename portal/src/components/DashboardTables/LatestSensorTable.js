import {
    Card,
    CardContent,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow
} from "@mui/material";

const readings = [

    {
        asset: "Excavator-01",
        temp: 72,
        vibration: 2.1,
        power: 620
    },

    {
        asset: "Truck-04",
        temp: 43,
        vibration: 0.8,
        power: "-"
    },

    {
        asset: "Server-02",
        temp: 34,
        vibration: "-",
        power: 205
    },

    {
        asset: "Generator-01",
        temp: 57,
        vibration: 1.3,
        power: 470
    }

];

export default function LatestSensorTable() {

    return (

        <Card>

            <CardContent>

                <Typography
                    variant="h6"
                    gutterBottom
                >
                    Latest Sensor Readings
                </Typography>

                <Table>

                    <TableHead>

                        <TableRow>

                            <TableCell>Asset</TableCell>

                            <TableCell>Temperature</TableCell>

                            <TableCell>Vibration</TableCell>

                            <TableCell>Power</TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {

                            readings.map((row) => (

                                <TableRow key={row.asset}>

                                    <TableCell>{row.asset}</TableCell>

                                    <TableCell>{row.temp}</TableCell>

                                    <TableCell>{row.vibration}</TableCell>

                                    <TableCell>{row.power}</TableCell>

                                </TableRow>

                            ))

                        }

                    </TableBody>

                </Table>

            </CardContent>

        </Card>

    );

}