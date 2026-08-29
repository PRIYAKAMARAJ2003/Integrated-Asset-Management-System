import { DataGrid } from "@mui/x-data-grid";

import {

    Paper,

    Button

} from "@mui/material";

import SeverityChip from "./SeverityChip";

import StatusChip from "./StatusChip";

export default function AlertTable({

    alerts,

    onViewAlert

}) {

    const columns = [

        {

            field: "alertId",

            headerName: "Alert ID",

            flex: 1

        },

        {

            field: "assetName",

            headerName: "Asset",

            flex: 1.5

        },

        {

            field: "message",

            headerName: "Alert",

            flex: 2

        },

        {

            field: "severity",

            headerName: "Severity",

            flex: 1.2,

            renderCell: (params) => (

                <SeverityChip severity={params.value} />

            )

        },

        {

            field: "status",

            headerName: "Status",

            flex: 1.2,

            renderCell: (params) => (

                <StatusChip status={params.value} />

            )

        },

        {

            field: "time",

            headerName: "Time",

            flex: 1.8

        },

        {

            field: "action",

            headerName: "Action",

            flex: 1,

            sortable: false,

            renderCell: (params) => (

                <Button

                    variant="contained"

                    size="small"

                    onClick={() => onViewAlert(params.row)}

                >

                    View

                </Button>

            )

        }

    ];

    return (

        <Paper sx={{ height: 500, width: "100%" }}>

            <DataGrid

                rows={alerts}

                columns={columns}

                pageSizeOptions={[5, 10, 20]}

                initialState={{

                    pagination: {

                        paginationModel: {

                            pageSize: 5

                        }

                    }

                }}

                disableRowSelectionOnClick

            />

        </Paper>

    );

}