import Store from "../Store";
import ProductCard from "../ProductCard";
import ProductProfile from "./ProductProfile";

import {
    BrowserRouter,
    Routes,
    Route,
} from "react-router-dom";

const profileRoutes = [
    {path: "/ProductProfile", title: "Profile", element: <ProductProfile/>}
    ]

const ProductCanvas = () => {

    const pesticides = Store((state)=> state.pesticides)
    console.log(pesticides)
    // const productCardPropsData: productCardProps[] =pesticides.map((item) => ({
    //                             productImage: item.productImage,
    //                             productName: item.product.name,
    //                             manufacturerName: item.product.manufacturerName,
    //                             cost: item.product.cost
    //                         }));
    
    return(
        <>
            {pesticides.map((item)=>
                <ProductCard 
                    key={item.productId}

                    productImage={item.productImage}
                    productName={item.product.name}
                    manufacturerName={item.product.manufacturerName}
                    cost={item.product.cost} productId={""}
                    ></ProductCard>
                )}
        </>
    )
}

export default ProductCanvas