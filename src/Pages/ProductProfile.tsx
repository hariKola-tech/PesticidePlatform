
import { Box, Button } from "@mui/material";
import { useState } from "react";
import { useLocation } from "react-router-dom";
import Store from "../Store";
import image1 from '../assets/image_1.png'
import PopUpScreen from "../PopUpScreen";



const ProductProfile = () => {
    const location = useLocation();
    const [selected, setSelected] = useState<string | null>(null);
    const [popUpData, setPopUpData] = useState<any>(null);
    const pesticides = Store((state) => state.pesticides)
    const product = pesticides.find((item) => item.productId === location.state.productId)
    // console.log(product)
    const Buttons = {Bottom: [{name: 'Effects', data: product?.effects}, 
                              {name: 'Protection', data: product?.protect}, 
                              {name: 'Rain', data: product?.rain},
                              {name: 'stage', data: product?.stage}],
                        side: [{name: 'Mix&Apply',data: product?.mixApply},
                                {name: 'Kill Type',data: product?.pestKillType},
                                {name: 'Crop Saftey',data: product?.cropSaftey},
                                {name: 'Benifit', data: product?.benifit},
                                {name: 'More', data: product?.extras}]}
    return(
        <>
            <Box sx={{display:"flex", 
                    gap:3,
                    padding:6, 
                    justifyContent: "center", 
                    alignContent: "center",
                    borderRadius:10,
                    boxShadow:10    
                    }}>
                <Box sx={{border:0}}>
                    <Box sx={{border: 0, display:"flex", gap:1, alignSelf:"center", width:600}}>
                        {/* Image */}
                        <Box sx={{display: "flex",flexDirection:"column", gap:1}} >
                            <Box sx={{borderRadius:2, boxShadow:5, width:210, height:210}}>
                                 <img src={image1} alt="" style={{width:200, height:200}}/>
                            </Box>
                           
                            {/* Composition*/}
                            <Box sx={{ fontSize:15, borderRadius:2, boxShadow:5, paddingLeft:1, width:210}}>
                                {product?.product.componsition}
                            </Box>
                            {/* Company Name */}
                            <Box sx={{ fontSize:20, borderRadius:2, boxShadow:5, paddingLeft:1, width:210}}>
                                {product?.product.manufacturerName}
                            </Box>
                        </Box>
                        <Box sx={{border: 0, width: 400, display:"flex", gap:0.5, flexDirection: "column"}}>
                            {/* Product Name */}
                            <Box sx={{display: "flex", justifySelf: "left",padding:1, borderRadius:2, boxShadow:5, flexWrap:"wrap", fontSize:20}}>
                                {product?.product.name}
                            </Box>
                            <Box sx={{border:0, display: "flex", gap:1}}>
                                {/* Crops */}
                                <Box sx={{display: "flex", justifySelf:"left", fontSize:15, gap:1,  width: 150, border:0, borderRadius:2, boxShadow:5, flexWrap: "wrap", padding:0.5}}>
                                    {product?.crops.map((item) => 
                                        <label>{item}</label>
                                    )}
                                </Box>
                                <Box sx={{border: 0, width: 250, padding:1, borderRadius:2,boxShadow:5, bgcolor:"#FF0000",
                                        "& label": {display:"flex", justifyContent: "left", fontSize: 11}
                                }}>

                                    {/* Warnings */}
                                    <label>Mix Compatibility: <b>{product?.warnings.tankMixCompatibility}</b></label>
                                    <label>Flowering Saftey: <b>{product?.warnings.floweringSaftey}</b></label>
                                    <label>Toxicity: <b>{product?.warnings.farmerToxicity}</b></label>
                                </Box>
                            </Box>

                            {/* Costs */}
                            <Box sx={{border:0, borderRadius:2, boxShadow:5,padding:1, display:"flex", gap:2, justifyContent: "center", fontSize:15}}>
                                <label>Rs.{product?.costs.costPerLiter}/<small>litter</small></label>
                                <label>Rs.{product?.costs.costPerAcre}/<small>Acre</small></label>
                                <label>Rs.{product?.costs.costPerSeason}/<small>Season</small></label>
                            </Box>
                            <Box sx={{border:0, gap:1, display:"flex",}}>

                                {/* pack sizes */}
                                <Box sx={{borderRadius:2, boxShadow:5, display:"flex", padding: 1, flexDirection:"column", width:150}}>
                                    <p style={{fontSize:13}}>Pack sizes:</p>
                                    {product?.availability.packSizes.map((item) => 
                                        <label>{item}<small>ml</small></label>
                                    )}
                                </Box>

                                {/* Available store */}
                                <Box sx={{ borderRadius:2, boxShadow:5, width:300,padding: 1, display:"flex", flexDirection:"column", justifyContent:"center", 
                                        "& label": {display:"flex", justifyContent:"left"}}}>
                                    <p style={{fontSize:13}}>Available in Store:</p>
                                    {product?.availability.availiableInStores.map((item) => 
                                        <label>{item}</label>
                                    )}
                                </Box>
                            </Box>
                            
                        </Box>
                    </Box>
                    {/* Bottom buttons */}
                    <Box sx={{display:"flex", justifyContent: "left", gap:1, padding:1, marginTop:3}}>
                        {Buttons.Bottom.map((item) => 
                            <Button variant="outlined"
                                    sx={{width:140}}
                                    onClick={() => {setSelected(prev => prev === item.name? null : item.name)
                                                    setPopUpData(item)}}>{item.name}</Button>
                        )}
                    </Box>
                </Box>
                {/* Side buttons */}
                <Box sx={{display:"flex", flexDirection:"column", gap:2, paddingLeft:1}}>
                    {Buttons.side.map((item) => 
                        <Button variant="outlined"
                                onClick={() => {setSelected(prev => prev === item.name? null : item.name)
                                                    setPopUpData(item)}}>{item.name}</Button>
                    )}  
                </Box>
            </Box>
            {selected && (
                <PopUpScreen
                    data={popUpData}
                    onClose={() => {setSelected(null); setPopUpData(null)}}
                />
                )}
        </>
    );
}

export default ProductProfile