import { DataGrid } from "@mui/x-data-grid";
import { Paper } from "@mui/material";
import AssetStatusChip from "./AssetStatusChip";

export default function AssetTable({

    assets,

    onSelectAsset

}) {

    const columns = [

        {
            field: "assetId",
            headerName: "Asset ID",
            flex: 1
        },

        {
            field: "assetName",
            headerName: "Asset Name",
            flex: 1.5
        },

        {
            field: "category",
            headerName: "Category",
            flex: 1.5
        },

        {
            field: "location",
            headerName: "Location",
            flex: 1.2
        },

        {
            field: "status",
            headerName: "Status",
            flex: 1.2,
            renderCell: (params) => (

                <AssetStatusChip
                    status={params.value}
                />

            )
        },

        {
            field: "temperature",
            headerName: "Temperature (°C)",
            flex: 1
        },

        {
            field: "power",
            headerName: "Power",
            flex: 1
        },

        {
            field: "fuel",
            headerName: "Fuel",
            flex: 1
        }

    ];

    return (

        <Paper sx={{ height: 500, width: "100%" }}>

            <DataGrid

                rows={assets}

                columns={columns}

                pageSizeOptions={[5,10,20]}

                initialState={{
                    pagination: {
                        paginationModel: {
                            pageSize: 5
                        }
                    }
                }}

                disableRowSelectionOnClick

                onRowClick={(params)=>onSelectAsset(params.row)}

            />

        </Paper>

    );

}