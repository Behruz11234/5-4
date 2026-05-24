const { Schema, model } = require("mongoose");

const bookSchema = new Schema({
    title: { type: String, required: true },       
    author: { type: Schema.Types.ObjectId, ref: "Author", required: true }, 
    category: { type: String, required: true },            
    reviewsCount: { type: Number, default: 0 },    
    description: { type: String }                  
}, { timestamps: true });

module.exports = model("Book", bookSchema);