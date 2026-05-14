import { Autocomplete, TextField } from "@mui/material";

type FilterProps = {
    label: string;
    options: string[];
};

const FilterDropdown = ({ label, options }: FilterProps) => {

    return (
        <Autocomplete
            options={options}
            freeSolo
            renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                />
            )}
        />
    );
};

export default FilterDropdown;