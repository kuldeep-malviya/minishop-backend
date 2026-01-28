import express from "express"
import mongoose from "mongoose"
import cors from "cors"

const app = express()
app.use(cors());
app.use(express.urlencoded({extended:true}))
app.use(express.json())

const port = process.env.PORT || 4000
//connenctions
const connetDb = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        
        console.log("mongoDb connected successfully!!!")
    } catch (error) {
        console.log("mongoDb connection error",error)
    }
}
connetDb()

const productSchema = new mongoose.Schema({
    name:String,
    price:Number,
    Image:String
})


// data fetch 
app.get("/product",async (req,res)=>{
    const product = await productModel.find()
    res.json(product)
})

// api admin 
app.post("/product",async (req,res) => {
    const product = new productModel()
    await product.save()
    res.json(product)
})

app.delete("/:id",async (req,res)=>{
    const product = await productModel.findByIdAndDelete(req.params.id)
    res.json(product)
})

const productModel = mongoose.model("product",productSchema)

app.listen(port ,()=> 
    {console.log(`server is running at http://localhost:${port}`)
})