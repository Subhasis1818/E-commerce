const mongoose=require("mongoose");

const orderSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    items:[
        {
            productId:{
                type:String,
                required:true
            },
            name:{
                type:String
            },
            image:{
                type:String
            },
            category:{
                type:String
            },
            quantity:{
                type:Number,
                required:true,
                min:1
            },
            price:{
                type:Number,
                required:true
            }
        }
    ],
    totalAmount:{
        type:Number,
        required:true
    },
    address:{
        fullName:{
            type:String,
            required:true
        },
        street:{
            type:String,
            required:true
        },
        city:{
           type:String,
           required:true,
        },
        postalCode:{
            type:String,
            required:true
        },
        country:{
            type:String,
            required:true
        }
    },
    paymentId:{
        type:String
    }
    ,
    status:{
        type:String,
        enum:["pending","order received","shipped","delivered"],
        default:"order received"
    }
},{timestamps:true});


module.exports=mongoose.model("Order",orderSchema);