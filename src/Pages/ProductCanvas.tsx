import Store from "../Store";
import ProductCard from "../ProductCard";
import { useNavigate } from "react-router-dom";



const ProductCanvas = () => {

    const pesticides = Store((state)=> state.pesticides)
    // console.log(pesticides)

    const navigateTo = useNavigate();

    const openProfile = (productId: string) =>{
        console.log(productId)
        navigateTo("/ProductProfile", {state: {productId: productId}})
        
    }
    
    return(
        <>
            {pesticides.map((item)=>
                <ProductCard 
                    key={item.productId}
                    productImage={item.productImage}
                    productName={item.product.name}
                    manufacturerName={item.product.manufacturerName}
                    cost={item.costs.costPerLiter} 
                    productId={item.productId}
                    onOpenProfileClick={openProfile}
                    ></ProductCard>
                )}
        </>
    )
}

export default ProductCanvas