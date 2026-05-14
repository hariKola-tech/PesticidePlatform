import Store from "../Store";
import ProductCard from "../ProductCard";


const ProductCanvas = () => {

    const pesticides = Store((state)=> state.pesticides)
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
                    productImage={item.productImage}
                    productName={item.product.name}
                    manufacturerName={item.product.manufacturerName}
                    cost={item.product.cost}
                    ></ProductCard>
                )}
        </>
    )
}

export default ProductCanvas