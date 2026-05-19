import type { pesticide } from "../Types";
import Store from "../Store";
import {Box, Button, TextField} from "@mui/material";
import { useRef, useState } from "react";
// import MultipleInputFeild from "./MultipleInputField";

const AddNewProduct = () => {

    const formSections = [
        {key: "productDetails", name: "Product Details", fields: [
                                                                    {name: "Product Id", type:"text",value: () => newProduct.current.productId, onChange: (value: string) => newProduct.current.productId = value},
                                                                    {name: "Product Name", type: "text",value: () => newProduct.current.product.name, onChange: (value: string) => newProduct.current.product.name = value},
                                                                    {name: "Company Name", type: "text",value: () => newProduct.current.product.manufacturerName, onChange: (value: string) => newProduct.current.product.manufacturerName = value},
                                                                    {name: "Composition", type: "text",value: () => newProduct.current.product.componsition, onChange: (value: string) => newProduct.current.product.componsition = value},
                                                                    {name: "Concentration", type: "number",value: () => newProduct.current.extras.concentration, onChange: (value: number) => newProduct.current.extras.concentration= value}
                                                                ]},
        {key: "uploadImage",    name: "Upload Image", fields: [{name: "Image", type: "text",value: () => newProduct.current.productImage, onChange: (value: string) => newProduct.current.productImage = value}]},
        {key: "crops",          name: "Crops", fields: [{name: "Crops", type:"multi",value: () => newProduct.current.crops, onChange: (value: string[]) => newProduct.current.crops = value}]},
        {key: "prices",         name: "Prices", fields: [
                                                            {name: "Cost/Liter", type:"number",value: () => newProduct.current.costs.costPerLiter, onChange: (value: number) => newProduct.current.costs.costPerLiter = value},
                                                            {name: "Cost/Acre", type:"number",value: () => newProduct.current.costs.costPerAcre, onChange: (value: number) => newProduct.current.costs.costPerAcre = value},
                                                            {name: "Cost//Season", type:"number",value: () => newProduct.current.costs.costPerSeason, onChange: (value: number) => newProduct.current.costs.costPerSeason= value},
                                                        ]},
        {key: "avaailability",  name: "Availability", fields:[
                                                            {name: "Pack Sizes", type:"multi",value: () => newProduct.current.availability.packSizes, onChange: (value: number[]) => newProduct.current.availability.packSizes = value},
                                                            {name: "Available in Stores", type:"multi",value: () => newProduct.current.availability.availiableInStores, onChange: (value: string[]) => newProduct.current.availability.availiableInStores = value}
                                                        ]},
        {key: "effect",         name: "Effect", fields: [
                                                            {name: "Resistance Level", type:"text",value: () => newProduct.current.effects.resistanceLevel, onChange: (value: string) => newProduct.current.effects.resistanceLevel = value},
                                                            {name: "Effectiveness", type:"number",value: () => newProduct.current.effects.Effectiveness, onChange: (value: number) => newProduct.current.effects.Effectiveness = value},
                                                            {name: "Insect Mortality", type:"number",value: () => newProduct.current.effects.benificialInsectMortality, onChange: (value: number) => newProduct.current.effects.benificialInsectMortality = value},
                                                            {name: "Infestation Control", type:"text",value: () => newProduct.current.effects.infestationControl, onChange: (value: string) => newProduct.current.effects.infestationControl = value},
                                                            {name: "Speed of Effect", type: "number",value: () => newProduct.current.effects.speedOfEffect, onChange: (value: number) => newProduct.current.effects.speedOfEffect = value},
                                                            {name: "Speed of effect Metric", type: "text",value: () => newProduct.current.effects.speedOfEffectMertic, onChange: (value: string) => newProduct.current.effects.speedOfEffectMertic = value}
                                                        ]},
        {key: "protection",     name: "Protection", fields: [
                                                            {name: "Reapperance in Days", type:"number",value: () => newProduct.current.protect.reappearanceInDays, onChange: (value: number) => newProduct.current.protect.reappearanceInDays = value},
                                                            {name: "Rotation Days Gap", type: "number",value: () => newProduct.current.protect.rotationDaysGap, onChange: (value: number) => newProduct.current.protect.rotationDaysGap = value},
                                                            {name: "Waiting Period Days", type: "number",value: () => newProduct.current.protect.waitingPeriodDays, onChange: (value: number) => newProduct.current.protect.waitingPeriodDays = value},
                                                            {name: "Protection Days", type: "number",value: () => newProduct.current.protect.protectionDays, onChange: (value: number) => newProduct.current.protect.protectionDays = value},
                                                            {name: "Repeat Spray Interval Days", type: "number",value: () => newProduct.current.protect.repeatSprayintervalDays, onChange: (value: number) => newProduct.current.protect.repeatSprayintervalDays = value}
                                                        ]},
        {key: "rain",           name: "Rain", fields: [
                                                            {name: "Rain Fastness(Hours)", type:"number",value: () => newProduct.current.rain.rainFastnessHours, onChange: (value: number) => newProduct.current.rain.rainFastnessHours = value},
                                                            {name: "Re-spray After Rain(Hours)", type: "number",value: () => newProduct.current.rain.reSprayAfterRain, onChange: (value: number) => newProduct.current.rain.reSprayAfterRain = value}
                                                        ]},
        {key: "stage",          name: "Stage", fields: [
                                                            {name: "Usage Growth Stage",type:"text",value: () => newProduct.current.stage.growthStageUse, onChange: (value: string) => newProduct.current.stage.growthStageUse = value},
                                                            {name: "Application Window DAS", type: "number",value: () => newProduct.current.stage.applicationWindowDAS, onChange: (value: number) => newProduct.current.stage.applicationWindowDAS = value}
                                                        ]},
        {key: "mixApply",       name: "Mix & Apply", fields: [
                                                            {name: "Mixing Dose",type:"number",value: () => newProduct.current.mixApply.mixingDose, onChange: (value: number) => newProduct.current.mixApply.mixingDose = value},
                                                            {name: "Mixing Dose Units",type:"text",value: () => newProduct.current.mixApply.mixingDoseUnits, onChange: (value: string) => newProduct.current.mixApply.mixingDoseUnits = value},
                                                            {name: "Solvent", type:"text",value: () => newProduct.current.mixApply.solvent, onChange: (value: string) => newProduct.current.mixApply.solvent = value},
                                                            {name: "Apply Type", type: "text",value: () => newProduct.current.mixApply.applyType, onChange: (value: string) => newProduct.current.mixApply.applyType = value}
                                                        ]},
        {key: "pests",          name: "Pests",  fields: [{name: "Pests", type: "multi", value: () => newProduct.current.pests, onchange: (value: string[]) => newProduct.current.pests = value}]},
        {key: "pestKillType",   name: "Pest Kill Type", fields: [
                                                            {name: "Action by Pest", type: "multi",value: () => newProduct.current.pestKillType.actionsByPest, onChange: (value: string[]) => newProduct.current.pestKillType.actionsByPest = value},
                                                            {name: "Pest Type", type: "multi",value: () => newProduct.current.pestKillType.pestType, onChange: (value: string[]) => newProduct.current.pestKillType.pestType = value}
                                                        ]},
        {key: "cropSaftey",     name: "Crop Saftey", fields: [
                                                            {name: "Phytotoxicity", type: "number",value: () => newProduct.current.cropSaftey.phytotoxicity, onChange: (value: number) => newProduct.current.cropSaftey.phytotoxicity = value},
                                                            {name: "Residue Level", type: "number",value: () => newProduct.current.cropSaftey.residueLeftLevel, onChange: (value: number) => newProduct.current.cropSaftey.residueLeftLevel = value}
                                                        ]},
        {key: "benifits",       name: "Benifits", fields: [{name: "Yield Protection", type: "number",value: () => newProduct.current.benifit.yieldProtection, onChange: (value: number) => newProduct.current.benifit.yieldProtection= value}]},
        {key: "extras",         name: "Extras", fields: [
                                                            {name: "Shelf Life",type: "number",value: () => newProduct.current.extras.shelfLife, onChange: (value: number) => newProduct.current.extras.shelfLife = value},
                                                            {name: "Shelf Life Metric",type: "text",value: () => newProduct.current.extras.shelfLifeMetic, onChange: (value: string) => newProduct.current.extras.shelfLifeMetic = value},
                                                            {name: "Storage Temp",type: "number",value: () => newProduct.current.extras.storageTemparature, onChange: (value: number) => newProduct.current.extras.storageTemparature = value},
                                                            {name: "Heat Tolarance", type: "number",value: () => newProduct.current.extras.heatTolarance, onChange: (value: number) => newProduct.current.extras.heatTolarance= value},
                                                            {name: "Smell Intensity", type: "text",value: () => newProduct.current.extras.smellIntensity, onChange: (value: string) => newProduct.current.extras.smellIntensity = value},
                                                            {name: "Humidity Performance", type: "number",value: () => newProduct.current.extras.humidityPerformance, onChange: (value: number) => newProduct.current.extras.humidityPerformance = value},
                                                            {name: "Sprayer Issues", type: "text",value: () => newProduct.current.extras.sprayerIssues, onChange: (value: string) => newProduct.current.extras.sprayerIssues = value},
                                                            {name: "Climate Sutability", type: "text",value: () => newProduct.current.extras.climateSutability, onChange: (value: string) => newProduct.current.extras.climateSutability = value}
                                                        ]},
        {key: "warnings",       name: "Warninngs", fields: [
                                                            {name: "Tank Mix Compatibility", type: "text",value: () => newProduct.current.warnings.tankMixCompatibility, onChange: (value: string) => newProduct.current.warnings.tankMixCompatibility= value},
                                                            {name: "Flowering Saftey", type: "text",value: () => newProduct.current.warnings.floweringSaftey, onChange: (value: string) => newProduct.current.warnings.floweringSaftey= value},
                                                            {name: "Farmer Toxicity", type: "text",value: () => newProduct.current.warnings.farmerToxicity, onChange: (value: string) => newProduct.current.warnings.farmerToxicity = value}
                                                        ]},

    ]
    
    const [selected, setSelected] = useState<any>(null);
    const [completedSections, setCompletedSections] = useState<string[]>([]);
    const [showPreview, setShowPreview] = useState(false);
    const [, forceRefresh] = useState({});
    const [multiInputValues, setMultiInputValues] = useState<Record<string, string>>({});
    const addProduct = Store((state) => state.addProduct)
    const newProduct = useRef<pesticide>({
        productId: "", 
        product: {name: "", manufacturerName: "", componsition:""},
        productImage: "",
        crops: [],
        pests: [],
        costs: {costPerLiter: 0,costPerAcre: 0,costPerSeason: 0},
        availability: {packSizes: [],availiableInStores: []},
        effects: {resistanceLevel: "",Effectiveness: 0, benificialInsectMortality: 0,infestationControl: "",speedOfEffect: 0, speedOfEffectMertic: ""},
        protect: {reappearanceInDays: 0,rotationDaysGap: 0,waitingPeriodDays: 0,protectionDays: 0,repeatSprayintervalDays:0},
        rain: {rainFastnessHours: 0,reSprayAfterRain: 0,},
        stage: {growthStageUse: "", applicationWindowDAS:0},
        mixApply: {mixingDose: 0 ,mixingDoseUnits: "", solvent: "", applyType: ""},
        pestKillType: {actionsByPest: [],pestType: [] },
        cropSaftey:{phytotoxicity: 0,residueLeftLevel: 0},
        benifit:{yieldProtection: 0},
        extras: {concentration: 0,shelfLife: 0,shelfLifeMetic: "",storageTemparature: 0,heatTolarance: 0,smellIntensity: "",
                humidityPerformance: 0,sprayerIssues:"",climateSutability: ""},
        warnings:{tankMixCompatibility: "",floweringSaftey: "",farmerToxicity: ""}
    })

    const submitHanldler = (e:any) =>{
        e.preventDefault();
        console.log(newProduct);
        if(selected){
        setCompletedSections((prev:any) => {
            if(prev.includes(selected.key)) return prev;
            return [...prev, selected.key];
        });

        setSelected(null);
        }

        // if all forms submitted
        if(completedSections.length + 1 === formSections.length){
            setShowPreview(true);
        }
    }
    return(
        // total canvas
        <Box sx={{width: 800, borderRadius:5,gap:2,padding:3, boxShadow:10, display: "flex", flexDirection: "column"}}>
            {/* Buttons */}
            <label style={{fontSize:9}}>Fill the details in all sections  below</label>
            <Box sx={{display:"flex", flexWrap: "wrap", gap:0.25, justifyContent: "center"}}>
                {formSections.map((item) =>
                    <Button variant="outlined" 
                            sx={{
                                width:150,
                                fontSize:9,
                                backgroundColor: completedSections.includes(item.key)
                                    ? "green"
                                    : "white",
                                color: completedSections.includes(item.key)
                                    ? "white"
                                    : "black",
                                "&:hover": {
                                    backgroundColor: completedSections.includes(item.key)
                                        ? "green"
                                        : "#f5f5f5",
                                }
                            }}
                            key={item.key}
                            onClick={() => setSelected(item)}
                            >{item.name}</Button>
                )}
            </Box>

            {/* Form area */}
            {selected && (
            <form style={{display: "flex",justifyContent: "center",}} onSubmit={submitHanldler}>
            <Box sx={{
                    border:0,
                    borderRadius:5, 
                    boxShadow: 1,
                    width:500,
                    display: "flex",
                    flexDirection: "column",
                    gap:1,
                    padding:2,
                    alignSelf: "center"}}>
                {selected.fields.map((item: any) => {
                    switch (item.type){
                        case "text":
                        case "number": 
                        return(
                            <Box sx={{display: "flex", flexDirection: "column", "& label":{alignSelf: "flex-start"}}}>
                            <label style={{fontSize:11}}>{item.name}</label>
                            <TextField
                            // placeholder={item.name}
                            type={item.type}
                            key={item.name}
                            value={item.value()}
                            required
                            sx={{
                                width: 300,
                                "& .MuiInputBase-root": {
                                    height: 30,
                                    borderRadius: 3
                                },
                                "& .MuiInputBase-input": {
                                    padding: "10px 12px",
                                    height: 11,
                                    fontSize: 12
                                },
                            }}
                            onChange={(e) => {item.onChange( item.type === "number"? Number(e.target.value): e.target.value);
                                    forceRefresh({});
                                        }   
                                    }
                            />
                            </Box>
                        );
                        case "multi":
                            return(
                                <Box
                                    sx={{
                                        display: "flex",
                                        flexDirection: "column",
                                        "& label":{
                                            alignSelf: "flex-start"
                                        }
                                    }}
                                >
                                    <label style={{fontSize:11}}>
                                        {item.name}
                                    </label>

                                    <TextField
                                        key={item.name}
                                        required
                                        multiline
                                        value={
                                            multiInputValues[item.name] ??
                                            item.value().join(", ")
                                        }
                                        sx={{
                                            width: 300,
                                            "& .MuiInputBase-root": {
                                                minHeight: 30,
                                                borderRadius: 3
                                            },
                                            "& .MuiInputBase-input": {
                                                padding: "10px 12px",
                                                fontSize: 12
                                            },
                                        }}
                                        onChange={(e) => {

                                            // allow free typing including commas
                                            setMultiInputValues((prev) => ({
                                                ...prev,
                                                [item.name]: e.target.value
                                            }));

                                            // convert to array internally
                                            const values = e.target.value
                                                .split(",")
                                                .map((val:string) => val.trim())
                                                .filter((val:string) => val !== "");

                                            item.onChange(values);

                                            forceRefresh({});
                                        }}
                                    />
                                </Box>
                            )
                    default: return null
                        
                    }})}
                <Button variant="outlined" 
                        type="submit"
                        sx={{width:50, fontSize:9, alignSelf:"flex-end" }}
                        >Save</Button>
                
            </Box>
            </form>
            )}
            {/* Preview */}
            {showPreview && (
                <Box
                    sx={{
                        borderRadius: 5,
                        boxShadow: 5,
                        padding: 3,
                        display: "flex",
                        flexDirection: "column",
                        gap: 2
                    }}
                >
                    <label style={{fontSize:18, fontWeight:"bold"}}>
                        Product Preview
                    </label>

                    {formSections.map((section:any) => (
                        <Box
                            key={section.key}
                            sx={{
                                border: "1px solid #ccc",
                                borderRadius: 2,
                                padding: 2,
                                display: "flex",
                                flexDirection: "column",
                                gap: 1
                            }}
                        >
                            <label
                                style={{
                                    fontWeight: "bold",
                                    fontSize: 14
                                }}
                            >
                                {section.name}
                            </label>

                            {section.fields.map((field:any) => (
                                <label key={field.name} style={{fontSize:12}}>
                                    <b>{field.name}</b> :

                                    {
                                        Array.isArray(field.value())
                                            ? field.value().join(", ")
                                            : String(field.value())
                                    }
                                </label>
                            ))}
                        </Box>
                    ))}

                    <Button
                        variant="contained"
                        onClick={() => addProduct(newProduct.current)}
                        sx={{
                            width:150,
                            alignSelf:"flex-end"
                        }}
                    >
                        Add Product
                    </Button>
                </Box>
            )}
            
        </Box>
    )
}

export default AddNewProduct
