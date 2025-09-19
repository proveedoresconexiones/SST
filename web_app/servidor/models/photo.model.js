const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const photoSchema = new Schema({
    area: {
        type: Schema.Types.ObjectId,
        ref: 'Area',
        required: true
    },
    imageUrl: {
        type: String,
        required: true
    },
    risks: {
        type: String
    },
    recommendations: [{
        type: Schema.Types.ObjectId,
        ref: 'Product'
    }]
}, {
    timestamps: true,
});

const Photo = mongoose.model('Photo', photoSchema);

module.exports = Photo;
