const mongoose = require('mongoose')

const tagSchema = mongoose.Schema({
    title:{type: String, required: true, unique: true}
})

const Tag = mongoose.model('Tags', tagSchema)

module.exports= {Tag};