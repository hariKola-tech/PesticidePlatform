export type pesticide = {
    productId: string,
    product: {
        name: string,
        manufacturerName: string,
        cost: number,
        crop: string[]
    },
    productImage: string 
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

export type FilterProps = {
    label: string;
    options: string[];
    filterkey: keyof searchInput;
    onValueChange: (key: keyof searchInput, value: string) => void; // function to capture filter value
    css: object;
};

export type productCardProps = {
    productId: string;
    productImage: string; // React treats string as URL while feteching images
    productName: string;
    manufacturerName: string;
    cost: number;
    onOpenProfileClick: (buttonId: string) => void;
}
