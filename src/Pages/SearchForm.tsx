import { useRef } from "react";
import Store from "../Store";
import {Container, Box,  Button} from '@mui/material';
import DropdownFilter from "../DropdownFilter";
import  { type searchInput } from "../Types";

const SearchForm = () => {
    
    const DropdownFilters: {label: string; key: keyof searchInput; options: string[]}[] = 
        [
            {label: 'Crops', key:'crop', options: ['C1', 'C2', 'C3']},
            {label: 'Pests ', key:'pest', options: ['P1', 'P2', 'P3']},
            {label: 'Company', key:'company', options: ['Cm1', 'Cm2', 'Cm3']}
        ]
    const searchKeys = useRef<searchInput>({
        product: '',
        crop: '',
        pest: '',
        company: ''
    });

    const pesticides = Store((state) => state.pesticides) // pulling pesticides from
    const pesticideDropdownFilterOptions = pesticides.map((item)=> item.product.name) // colloection all pesticide names

    const handleFilterChnage = (key: keyof searchInput, value: string) =>{
        // console.log(searchKeys.current[key as keyof searchInput])
        searchKeys.current[key as keyof searchInput] = value; // updating searchKeys values baased on the keys
        
    }

    const handleSubmit = () => {
        console.log(searchKeys.current)
    }

    
    return(
        <>
            <Container sx={{
                display: "flex", 
                justifyContent: "center", 
                marginTop:1,
                }}>
                <Box sx={{
                    border: 1, 
                    height:300, 
                    width:600,
                    borderRadius:10}}> 
                    <DropdownFilter  // Seacrh box
                        label="Pesticides"
                        options={pesticideDropdownFilterOptions}
                        filterkey= "product" // name of the key to update in the keys object
                        onValueChange={handleFilterChnage}
                        css={{width: 400, "& .MuiOutlinedInput-root": {height:40}, marginTop:3, }}
                        ></DropdownFilter>
                    <Box sx={{display:"flex", gap:5, justifyContent:"center", marginTop:5}}>
                        {DropdownFilters.map(({label, key, options})=>(
                            <DropdownFilter // Additional dropdowns
                                key={key} 
                                label={label} 
                                options={options}
                                filterkey={key}
                                onValueChange={handleFilterChnage}
                                css={{width:150, "& .MuiOutlinedInput-root": {height:40}}}
                                ></DropdownFilter>
                        ))}
                    </Box> 
                    <Button 
                        variant="outlined" 
                        sx={{marginTop:5}}
                        onClick={handleSubmit}>Submit</Button>    
                </Box>
            </Container>
        </>
    )
}
export default SearchForm