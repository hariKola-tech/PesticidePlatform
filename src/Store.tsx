import { create } from "zustand";
import {type store } from "./Types";
import image1 from "./assets/image_1.png"
import image2 from "./assets/image_2.png"



const Store = create<store>((set)=>({
    pesticides: [
        {productId: 'P1', 
            product: {name: 'Karate', manufacturerName: 'Synzenta', cost: 200, crop: ['Mirchi']},
            productImage: image1},
        {productId: 'P2', 
            product: {name: 'Nomimi Gold', manufacturerName: 'UPL', cost: 150, crop: ['Paddy']},
            productImage: image2}
    ],
    addProduct: (pesticideData) => set((state) => ({pesticides:[...state.pesticides, pesticideData]})),

    removeProduct:(pesticideId) => set(
        (state) => ({pesticides: state.pesticides.filter(
            (pesticide) => pesticide.productId !== pesticideId)
        }))
}))

export default Store