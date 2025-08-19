const mongoose = require('mongoose')

const linkSchema = mongoose.Schema({
   hash:{ type: String, reuired: true},
   userId:{ type:mongoose.Schema.Types.ObjectId, ref: 'Users', required: true},
})

const linkModel = mongoose.model('Links', linkSchema)

module.exports = { linkModel }