const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const visitSchema = new Schema({
  client: {
    type: Schema.Types.ObjectId,
    ref: 'Client',
    required: true
  },
  date: {
    type: Date,
    required: true,
    default: Date.now
  },
  description: {
    type: String,
    trim: true
  },
  areas: [{
    type: Schema.Types.ObjectId,
    ref: 'Area'
  }]
}, {
  timestamps: true,
});

const Visit = mongoose.model('Visit', visitSchema);

module.exports = Visit;
