
import { useRef } from "react";
import type { Kpesticide } from "./Types";
import { Box, TextField, Button } from "@mui/material";
import MultipleInputFeild from "./MultipleInputField";
import Store from "./Store";


const AddProduct = () => {

    
    const addproduct = Store((state) => state.addProduct)
    const newProduct = useRef<Kpesticide>({
        productId: '',
        product:{
                name: '',
                manufacturerName: ''  ,
                cost: 0,
                crop: []                 
            },
        productImage: ''          
    });

    // const loadNewProduct = (productId:string) => {
    //     newProduct.current.productId = productId
    //     console.log(newProduct)
    // }
    const formInputFeilds = [
        {fieldName: "Product Id", onchange: (value: string) => newProduct.current.productId = value},
        {fieldName: "Product Name", onchange: (value: string) => newProduct.current.product.name = value},
        {fieldName: "Company Name", onchange: (value: string) => newProduct.current.product.manufacturerName = value},
        {fieldName: "Cost/Price(INR)", onchange: (value: string) => newProduct.current.product.cost=  Number(value)},
        {fieldName: "Upload Image", onchange: (value: string) => newProduct.current.productImage = value}
    ]
    const addProductHandler = () => {
        console.log(newProduct);
        // addproduct(newProduct.current)
    }

    return(
        <>
            <form onSubmit={addProductHandler}>
            <Box sx={{border:0, display: "flex", flexDirection:"column", gap:2, alignItems: "center",
                    width:500, padding:3, borderRadius:5, boxShadow:10, justifySelf: "center"
            }}>
                
                    {formInputFeilds.map((item) =>(
                        <TextField 
                            placeholder={item.fieldName}
                            required={item.fieldName === "Product Id"}
                            sx={{"& .MuiOutlinedInput-root": {
                                    height: 30,
                                    width:400,
                                    alignItems: "flex-start",
                                },
                                "& .MuiOutlinedInput-input": {
                                    height: "100% !important",
                                    boxSizing: "border-box",
                                },
                                }}
                            onChange={(e)=> {item.onchange(e.target.value)}}>
                        </TextField>
                    ))}
                    
                    <MultipleInputFeild onValueChange={(values) => newProduct.current.product.crop = values}/>

                    <Button variant="outlined" sx={{ alignSelf: "end", marginRight:3}}
                            type="submit"
                            >Add</Button>
                
            </Box>
            </form>
        </> 

    )
}
export default AddProduct