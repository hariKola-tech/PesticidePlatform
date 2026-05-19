import { create } from "zustand";
import {type store } from "./Types";
import image1 from "./assets/image_1.png"
import image2 from "./assets/image_2.png"



const Store = create<store>((set)=>({
    pesticides: [
        {
        productId: "P1", 
        product: {name: "Regent 5 SC", manufacturerName: "Bayer", componsition:"Fipronil"},
        productImage: image1,
        crops: ["Cotton", "Mirchi", "Paddy", "Pesara", "Corn"],
        pests: ["Whiteflies", "Jassids", "Termites", "Rice stem borer", "Shoot fly larvae"],
        costs: {costPerLiter: 590,costPerAcre: 590,costPerSeason: 1800},
        availability: {packSizes: [250, 500],availiableInStores: ["Alex Agro", "Bob Seeds and Pesticides"]},
        effects: {resistanceLevel: "Medium", Effectiveness: 90, benificialInsectMortality: 40, infestationControl: "High", speedOfEffect: 36, speedOfEffectMertic: "Hours"},
        protect: {reappearanceInDays: 12,rotationDaysGap: 10,waitingPeriodDays: 10,protectionDays: 12,repeatSprayintervalDays:10},
        rain: {rainFastnessHours: 6,reSprayAfterRain: 6,},
        stage: {growthStageUse: "vegitative", applicationWindowDAS:15},
        mixApply: {mixingDose: 0.5 ,mixingDoseUnits: "ml/L", solvent: "Water", applyType: "Spray"},
        pestKillType: {actionsByPest: ["Contact", "Stystemic"],pestType: ["Sucking", "Root Borers", "Stem Borers"] },
        cropSaftey:{phytotoxicity: 2, residueLeftLevel: 0.03},
        benifit:{yieldProtection: 20},
        extras: {concentration: 5,shelfLife: 2.5 ,shelfLifeMetic: "Years", storageTemparature: 35 ,heatTolarance: 40 ,smellIntensity: "Mild",
                humidityPerformance: 85, sprayerIssues:"None",climateSutability: "All Zones"},
        warnings:{tankMixCompatibility: "All", floweringSaftey: "Avoid During Flowering",farmerToxicity: "Class II"}
        },
         {
        productId: "P2", 
        product: {name: "Karate 5 EC", manufacturerName: "Syngenta", componsition:"Lambda-cyhalothrin"},
        productImage: image2,
        crops: ["Cotton", "Mirchi", "GreenGram"],
        pests: ["Mealybugs","Brown planthopper", "Caterpillars", "Tobacco caterpillar", "Beetles"],
        costs: {costPerLiter: 900,costPerAcre: 300,costPerSeason: 1000},
        availability: {packSizes: [100, 250, 500], availiableInStores: ["Ethan Agro", "Steven Pesticides"]},
        effects: {resistanceLevel: "High", Effectiveness: 85, benificialInsectMortality: 65, infestationControl: "Moderate", speedOfEffect: 3, speedOfEffectMertic: "Hours"},
        protect: {reappearanceInDays: 8,rotationDaysGap: 8,waitingPeriodDays: 4,protectionDays: 9,repeatSprayintervalDays:10},
        rain: {rainFastnessHours: 2.5,reSprayAfterRain: 2,},
        stage: {growthStageUse: "Pre-Flowering", applicationWindowDAS:20},
        mixApply: {mixingDose: 2 ,mixingDoseUnits: "ml/L", solvent: "Water", applyType: "Spray"},
        pestKillType: {actionsByPest: ["Contact", "Stomach"],pestType: ["Sucking", "Chewing"] },
        cropSaftey:{phytotoxicity: 3, residueLeftLevel: 0.01},
        benifit:{yieldProtection: 15},
        extras: {concentration: 5,shelfLife: 2.5 ,shelfLifeMetic: "Years", storageTemparature: 35 ,heatTolarance: 40 ,smellIntensity: "Mild",
                humidityPerformance: 70, sprayerIssues:"None",climateSutability: "All Zones"},
        warnings:{tankMixCompatibility: "All Fingicides", floweringSaftey: "Avoid During Flowering",farmerToxicity: "Class II"}
        }
    ],
    addProduct: (pesticideData) => set((state) => ({pesticides:[...state.pesticides, pesticideData]})),

    removeProduct:(pesticideId) => set(
        (state) => ({pesticides: state.pesticides.filter(
            (pesticide) => pesticide.productId !== pesticideId)
        }))
}))

export default Store