import { Box,  Button } from "@mui/material";
import ForwardButtonImage from "./assets/ForwardButton.png"
import type { productCardProps } from "./Types";

const ProductCard = ({productId, productImage, productName, manufacturerName, cost, crops, pests, onOpenProfileClick}:productCardProps) =>{

    return(
        <Box sx={{border: 0, 
                    borderRadius:2,
                    width:700, 
                    height:120, 
                    alignSelf:"center", 
                    marginTop:3, 
                    display: "flex", 
                    alignItems: "center",
                    gap:2, 
                    boxShadow:10,
                    padding:1
                    }}>
            <Box 
            component="img" 
            src={productImage}
            sx={{height:100, width:100, objectfit:"cover", }}
            ></Box>

            <Box sx={{border: 0, display: "flex", flexDirection: "column", width:400,height: 100, alignItems:"flex-start"}}>
                {/* Product name     */}
                
                <label id="productName" style={{fontSize: 25}}>{productName || `N/A`}</label>

                <Box sx={{border: 0, display:"flex", width:"100%", gap:1}}>
                    <Box sx={{border: 0, display:"flex", flexDirection: "column", alignItems:"flex-start"}}>
                        <label id="manufacturerName" style={{fontSize: 15}}>{manufacturerName || `N/A`}</label>
                        <label id="cost" style={{fontSize: 20}}><small>Rs. </small>{cost || `N/A`}/-</label>
                    </Box>

                    <Box sx={{border: 0, display:"flex",flex:1, minWidth:0, flexDirection: "column", alignItems:"flex-end"}}> 
                       {/* Crops */}
                       <Box sx={{border:0, display: "flex", gap:1, fontSize:15}}>
                        {crops.map((item) => <label>{item} | </label>)}
                       </Box>
                      {/* Pests */}
                       <Box  sx={{border:0, display: "flex", gap:0.5, fontSize:10, flexWrap:"wrap", width:280}}>
                        {pests.map((item) => <label>{item} | </label>)}
                       </Box>
                    </Box>
                    
                </Box>
                

            </Box>
            <Button variant="outlined" sx={{height:70, justifySelf:"right"}} onClick={() => onOpenProfileClick(productId)}>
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