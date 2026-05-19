import { useState } from "react";
import Store from "../Store";
import {Container, Box,  Button} from '@mui/material';
import DropdownFilter from "../DropdownFilter";
import type {  searchInput, SearchBarProps } from "../Types";

const SearchBar = ({onFilter}: SearchBarProps) => {

    const pesticides = Store((state) => state.pesticides) // pulling pesticides from    
    const DropdownFilters: {label: string; key: keyof searchInput; options: string[]}[] = 
        [
            {label: 'Pesticides', key: 'product', options: pesticides.map((item)=> item.product.name)},
            {label: 'Crops', key:'crop', options:[...new Set(pesticides.flatMap((item)=> item.crops))]},
            {label: 'Pests ', key:'pest', options: [...new Set(pesticides.flatMap((item) => item.pests))]},
            {label: 'Company', key:'company', options: [...new Set(pesticides.map((item)=> item.product.manufacturerName))]}
            
        ]
     const [Filters, setFilters] = useState({
        product: '',
        pest: '',
        company:'',
        crop:''
    })
    // useEffect(() => {},[Filters])
    

    const handleFilterChnage = (key: keyof searchInput, value: string) =>{
        // console.log(searchKeys.current[key as keyof searchInput])
        setFilters((prev: searchInput) => ({
            ...prev,
            [key]: value
        }));
        
    }

    const handleSubmit = () => {
            onFilter(Filters)
    }
    
    const handleClear = () => {
        setFilters({
            product: '',
            pest: '',
            company:'',
            crop:''
        })
        onFilter({
            product: '',
            pest: '',
            company:'',
            crop:''
        })
    }

    
    return(
        <Box sx={{borderRadius:5, boxShadow:5, padding:1}}>
            <Container >
                <Box sx={{
                    border: 0,
                    display: "flex",
                    gap:2,
                    alignItems: "flex-start",
                    flexWrap: "nowrap",
                    }}>
                    {DropdownFilters.map(({ label, key, options }) => (
                        <Box
                            key={key}
                        >
                            <DropdownFilter
                                label={label}
                                options={options}
                                value = {Filters[key]}
                                filterkey={key}
                                onValueChange={handleFilterChnage}
                                css={
                                    label === "Pesticides"
                                        ? {
                                            width: 150,
                                            "& .MuiOutlinedInput-root": { height: 40 , fontSize:14},
                                        }
                                        : {
                                            width: 150,
                                            "& .MuiOutlinedInput-root": { height: 40, fontSize:14 }
                                        }
                                    
                                    
                                }
                            />
                        </Box>
                    ))}
                    {/* Not goving gap in btw bottom filters */}

                    <Button 
                        variant="outlined" 
                        sx={{ height:40, whiteSpace: "nowrap"}}
                        onClick={handleSubmit}>Submit</Button>
                    <Button 
                        variant="outlined" 
                        sx={{ height:40, whiteSpace: "nowrap"}}
                        onClick={handleClear}
                        >Clear</Button>    
                </Box>
                

            </Container>
        </Box>
    )
}
export default SearchBar