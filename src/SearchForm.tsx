import { useRef } from "react";
import Store from "./Store";
import {Container, Box,  Button} from '@mui/material';
import DropdownFilter from "./DropdownFilter";
import  { type searchInput } from "./Types";
import { MarginRounded } from "@mui/icons-material";

const SearchForm = () => {

    const pesticides = Store((state) => state.pesticides) // pulling pesticides from
    // console.log(pesticides)
    const pesticideDropdownFilterOptions = pesticides.map((item)=> item.product.name) // collecting all pesticide names
    
    const DropdownFilters: {label: string; key: keyof searchInput; options: string[]}[] = 
        [
            {label: 'Pesticides', key: 'product', options: pesticides.map((item)=> item.product.name)},
            {label: 'Crops', key:'crop', options:[...new Set(pesticides.flatMap((item)=> item.crops))]},
            {label: 'Pests ', key:'pest', options: ['P1', 'P2', 'P3']},
            {label: 'Company', key:'company', options: [...new Set(pesticides.map((item)=> item.product.manufacturerName))]}
            
        ]
    const searchKeys = useRef<searchInput>({
        product: '',
        crop: '',
        pest: '',
        company: ''
    });

    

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
                    border: 0, 
                    height:300, 
                    width:600,
                    borderRadius:10,
                    boxShadow:10,
                    display: "flex",
                    flexWrap: "wrap",
                    gap:5,                  //Appliying gap here, so that all element in the box will effect
                    justifyContent: "center"}}> 


                    
                    {/* <DropdownFilter  // Seacrh box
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
                    </Box>  */}
                    
                    {DropdownFilters.map(({ label, key, options }) => (
                        <Box
                            key={key}
                            sx={{
                                width: label === "Pesticides" ? "100%" : "auto",
                                display: "flex",
                                justifyContent:
                                    label === "Pesticides" ? "center" : "flex-start",
                                // gap: label == "Pesticides" ? 0 : 5
                            }}
                        >
                            <DropdownFilter
                                label={label}
                                options={options}
                                filterkey={key}
                                onValueChange={handleFilterChnage}
                                css={
                                    label === "Pesticides"
                                        ? {
                                            width: 400,
                                            "& .MuiOutlinedInput-root": { height: 40 },
                                            marginTop: 3,
                                        }
                                        : {
                                            width: 150,
                                            "& .MuiOutlinedInput-root": { height: 40 }
                                        }
                                }
                            />
                        </Box>
                    ))}
                    {/* Not goving gap in btw bottom filters */}

                    <Button 
                        variant="outlined" 
                        sx={{marginTop:2, height:50}}
                        onClick={handleSubmit}>Submit</Button>    
                </Box>
                

            </Container>
        </>
    )
}
export default SearchForm