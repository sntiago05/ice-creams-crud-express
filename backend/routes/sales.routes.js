import { Router } from "express";
import { saveData, getData } from "../utils.js";

/*
Sale
- id: number
- date: string
- products: array of products
- total: number

structure of products
- iceCreamId: number
- quantity: number
- subtotal: number
 */
const PATH = "./data/sales.json"
const PATH_TO_ICE_CREAMAS = "./data/ice-creams.json"
const router = Router()

router.get("/", (req, res) => {
    const data = getData(PATH)
    res.json(data)
})

router.post("/", (req, res) => {
    const data = getData(PATH)
    const id = data.length > 0 ? data.at(-1).id + 1 : 1
    const newSale = req.body
    const products = newSale.products
    products.forEach(p => p.subtotal = p.quantity * findIceCream(p.iceCreamId).price)
    newSale.total = products.reduce((acc, current) => acc + current.subtotal, 0)
    newSale.id = id
    data.push(newSale)
    saveData(PATH, data)
    res.status(201).json(newSale)
})

function findIceCream(id) {
    const data = getData(PATH_TO_ICE_CREAMAS)
    return data.find((c) => c.id === id)
}
export default router