import {
    FormControl,
    InputLabel,
    MenuItem,
    Select
} from "@mui/material";

export default function AssetSelector({

    assets,

    selected,

    setSelected

}) {

    return (

        <FormControl fullWidth>

            <InputLabel>

                Select Asset

            </InputLabel>

            <Select

                value={selected}

                label="Select Asset"

                onChange={(e)=>setSelected(e.target.value)}

            >

                {

                    assets.map(asset=>(

                        <MenuItem

                            key={asset.assetId}

                            value={asset.assetId}

                        >

                            {asset.assetName}

                        </MenuItem>

                    ))

                }

            </Select>

        </FormControl>

    );

}