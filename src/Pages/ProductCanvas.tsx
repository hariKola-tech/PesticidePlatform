import Store from "../Store";
import ProductCard from "../ProductCard";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
import SearchBar from "./SearchBar";
import { useState } from "react";



const ProductCanvas = () => {

    const allPesticides = Store((state)=> state.pesticides)
    // console.log(pesticides)

    const navigateTo = useNavigate(); // to open product profile

    const [searchFilters, setSearchFilters] = useState({
        product: '',
        pest: '',
        company:'',
        crop:''
    })
    const openProfile = (productId: string) =>{
        console.log(productId)
        navigateTo("/ProductProfile", {state: {productId: productId}})
        
    }
    
    const filteredPesticides = allPesticides.filter((item) => {
            const productMatch =
                searchFilters.product === "" ||
                item.product.name === searchFilters.product;
            const companyMatch =
                searchFilters.company === "" ||
                item.product.manufacturerName === searchFilters.company;
            const cropMatch =
                searchFilters.crop === "" ||
                item.crops.includes(searchFilters.crop);
            const pestMatch =
                searchFilters.pest === "" ||
                item.pests.includes(searchFilters.pest);
            return productMatch && companyMatch && cropMatch && pestMatch;
        });
    return(
        <>
            <SearchBar onFilter={setSearchFilters}></SearchBar>


            <Box>
            {filteredPesticides.map((item)=>
                <ProductCard 
                    key={item.productId}
                    productImage={item.productImage}
                    productName={item.product.name}
                    manufacturerName={item.product.manufacturerName}
                    cost={item.costs.costPerLiter}
                    crops={item.crops} 
                    pests={item.pests}
                    productId={item.productId}
                    onOpenProfileClick={openProfile}
                    ></ProductCard>
                )}
            </Box>
        </>
    )
}

export default ProductCanvas