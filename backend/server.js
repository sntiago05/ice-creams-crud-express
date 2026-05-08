import express from "express"
import cors from "cors"
import iceCreamsRoutes from "./routes/ice-creams.routes.js"
import salesRoutes from "./routes/sales.routes.js"
const app = express()
const PORT = 3000
app.use(express.json())
app.use(cors())
app.use("/ice-creams", iceCreamsRoutes)
app.use("/sales", salesRoutes)

app.listen(PORT, () => {
    console.log(`listen at  url http://localhost:${3000}`);
})