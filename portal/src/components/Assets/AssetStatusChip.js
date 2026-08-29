import { Chip } from "@mui/material";

export default function AssetStatusChip({ status }) {

    let color = "default";

    switch (status) {

        case "Healthy":
            color = "success";
            break;

        case "Warning":
            color = "warning";
            break;

        case "Critical":
            color = "error";
            break;

        default:
            color = "default";

    }

    return (

        <Chip

            label={status}

            color={color}

            size="small"

        />

    );

}