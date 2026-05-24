const { Schema, model } = require("mongoose");

const authorSchema = new Schema({
    name: { type: String, required: true },      
    birthDate: { type: String },                 
    deathDate: { type: String },                  
    bio: { type: String },                        
    image: { type: String }                      
}, { timestamps: true });

module.exports = model("Author", authorSchema);