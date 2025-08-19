const mongoose = require('mongoose');

// Allowed content types
const contentTypes = ['images', 'video', 'article', 'audio'];

const contentSchema = new mongoose.Schema({
    title: String,
    link: String,
    tags: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Tags' }], // array of tags
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true }
}); // adds createdAt & updatedAt

const ContentModel = mongoose.model('Contents', contentSchema);

module.exports = { ContentModel };
