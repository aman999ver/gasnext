import mongoose from 'mongoose';

const ServiceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please provide a title for this service.'],
    maxlength: [60, 'Title cannot be more than 60 characters'],
  },
  description: {
    type: String,
    required: [true, 'Please provide a description for this service.'],
    maxlength: [500, 'Description cannot be more than 500 characters'],
  },
  icon: {
    type: String,
    required: [true, 'Please provide an icon name for this service.'],
  },
  features: {
    type: [String],
    default: [],
  },
  price: {
    type: String,
    default: 'Contact for pricing',
  },
  active: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

export default mongoose.models.Service || mongoose.model('Service', ServiceSchema);
