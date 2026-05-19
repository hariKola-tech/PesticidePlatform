import { Autocomplete, TextField } from "@mui/material";
import {type DropdownFilterProps} from './Types.tsx'


const DropdownFilter = ({ label, options, filterkey, onValueChange, css, value }: DropdownFilterProps) => {

    return (
        <Autocomplete
            options={options}
            freeSolo
            value={value || ""}
            onInputChange={(event, value)=>{onValueChange(filterkey, value)}} // passing the values to the filter props
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                    sx={css}
                />
            
            )}
            
        />
    );
};

export default DropdownFilter;