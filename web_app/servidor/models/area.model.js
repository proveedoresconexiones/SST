const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const areaSchema = new Schema({
  visit: {
    type: Schema.Types.ObjectId,
    ref: 'Visit',
    required: true
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  photos: [{
    type: Schema.Types.ObjectId,
    ref: 'Photo'
  }]
}, {
  timestamps: true,
});

const Area = mongoose.model('Area', areaSchema);

module.exports = Area;
