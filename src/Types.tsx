export type Kpesticide = {
    productId: string,
    product: {
        name: string,
        manufacturerName: string,
        cost: number,
        crop: string[]
    },
    productImage: string 
}

export type pesticide = {
        productId: string, 
        product: {name: string, manufacturerName: string, componsition:string},
        productImage: string,
        crops: string[],
        pests: string[],
        costs: {costPerLiter: number,costPerAcre: number,costPerSeason: number},
        availability: {packSizes: number[],availiableInStores: string[]},
        effects: {resistanceLevel: string,Effectiveness: number, benificialInsectMortality: number,infestationControl: string,speedOfEffect: number, speedOfEffectMertic: string},
        protect: {reappearanceInDays: number,rotationDaysGap: number,waitingPeriodDays: number,protectionDays: number,repeatSprayintervalDays:number},
        rain: {rainFastnessHours: number,reSprayAfterRain: number,},
        stage: {growthStageUse: string, applicationWindowDAS:number},
        mixApply: {mixingDose: number ,mixingDoseUnits: string, solvent: string, applyType: string},
        pestKillType: {actionsByPest: string[],pestType: string[] },
        cropSaftey:{phytotoxicity: number,residueLeftLevel: number},
        benifit:{yieldProtection: number},
        extras: {concentration: number,shelfLife: number,shelfLifeMetic: string,storageTemparature: number,heatTolarance: number,smellIntensity: string,
                humidityPerformance: number,sprayerIssues:string,climateSutability: string},
        warnings:{tankMixCompatibility: string,floweringSaftey: string,farmerToxicity: string}
}

export type store = {
    pesticides: pesticide[];

    addProduct: (product: pesticide) => void;
    removeProduct: (productId: string) => void;

}

export type searchInput = {
    product: string,
    crop: string,
    pest: string,
    company: string
}

export type DropdownFilterProps = {
    label: string;
    options: string[];
    filterkey: keyof searchInput;
    onValueChange: (key: keyof searchInput, value: string) => void; // function to capture filter value
    css: object;
    value: any;
};

export type productCardProps = {
    productId: string;
    productImage: string; // React treats string as URL while feteching images
    productName: string;
    manufacturerName: string;
    cost: number;
    crops: string[];
    pests: string[];
    onOpenProfileClick: (buttonId: string) => void;
}
export type SearchBarProps = {
    onFilter: (filters: searchInput) => void;
}


