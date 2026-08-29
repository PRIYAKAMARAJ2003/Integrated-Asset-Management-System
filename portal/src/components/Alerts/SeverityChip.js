import { Chip } from "@mui/material";

export default function SeverityChip({ severity }) {

    const color =

        severity === "Critical"

            ? "error"

            : severity === "Warning"

            ? "warning"

            : "success";

    return (

        <Chip

            label={severity}

            color={color}

            size="small"

        />

    );

}