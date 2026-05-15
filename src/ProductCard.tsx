import { Box,  Button } from "@mui/material";
import ForwardButtonImage from "./assets/ForwardButton.png"
import type { productCardProps } from "./Types";

const ProductCard = ({productId, productImage, productName, manufacturerName, cost, onOpenProfileClick}:productCardProps) =>{

    console.log(typeof onOpenProfileClick);
    console.log(onOpenProfileClick);
    return(
        <Box sx={{border: 0, 
                    width:500, 
                    height:120, 
                    alignSelf:"center", 
                    marginTop:3, 
                    display: "flex", 
                    alignItems: "center",
                    gap:2, 
                    boxShadow:10,
                    padding:1.5
                    }}>
            <Box 
            component="img" 
            src={productImage}
            sx={{height:100, width:100, objectfit:"cover", }}
            ></Box>

            <Box sx={{border: 0, display: "flex", flexDirection: "column", width:350, alignItems:"flex-start"}}>
                {/* <label id="producId" style={{fontSize: 30}}>{productId || `N/A`}</label> */}
                <label id="productName" style={{fontSize: 30}}>{productName || `N/A`}</label>
                <label id="manufacturerName" style={{fontSize: 15}}>{manufacturerName || `N/A`}</label>
                <label id="cost" style={{fontSize: 20}}>{`Rs. ${cost || `N/A`}/-`}</label>

            </Box>
            <Button variant="outlined" sx={{height:70}} onClick={() => onOpenProfileClick(productId)}>
                <Box 
                    component="img" 
                    src={ForwardButtonImage}
                    sx={{height:65, objectfit:"cover", }}
                    ></Box>
            </Button>
        </Box>
        
    )
}

export default ProductCard