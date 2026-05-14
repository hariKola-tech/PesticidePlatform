import { Autocomplete, TextField } from "@mui/material";
import {type FilterProps} from './Types.tsx'


const DropdownFilter = ({ label, options, filterkey, onValueChange, css }: FilterProps) => {

    return (
        <Autocomplete
            options={options}
            freeSolo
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