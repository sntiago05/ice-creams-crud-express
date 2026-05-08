import { Router } from "express";
import { saveData, getData } from "../utils.js";
const router = Router()
const PATH = "./data/ice-creams.json"
router.get("/", (req, res) => {
    const data = getData(PATH)
    return res.json(data)
})

router.post("/", (req, res) => {
    const data = getData(PATH)
    const id = data.length > 0 ? data.at(-1).id + 1 : 1
    const iceCream = req.body
    iceCream.id = id
    data.push(iceCream)
    saveData(PATH, data)
    return res.status(201).json(iceCream)
})

router.delete("/:id", (req, res) => {
    const data = getData(PATH)
    const id = Number(req.params.id)
    const toDelete = data.find(i => i.id === id)
    if (!toDelete) return res.status(404).json({ message: "ice cream not found" })
    const filtered = data.filter((iceCream) => iceCream.id !== id)
    saveData(PATH, filtered)
    return res.json(toDelete)
})

router.put("/:id", (req, res) => {
    const data = getData(PATH)
    const id = Number(req.params.id)
    const index = data.findIndex(i => i.id === id)
    if (index === -1) return res.status(404).json({ message: "ice cream not found" })
    data[index] = {
        id,
        ...req.body
    }
    saveData(PATH, data)
    res.json(req.body)
})
router.patch("/:id", (req, res) => {
    const data = getData(PATH)

    const id = Number(req.params.id)

    const index = data.findIndex(i => i.id === id)

    if (index === -1) {
        return res.status(404).json({
            message: "ice cream not found"
        })
    }

    data[index] = {
        ...data[index],
        ...req.body
    }

    saveData(PATH, data)

    return res.json(data[index])
})

export default router