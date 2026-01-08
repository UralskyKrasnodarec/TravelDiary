const mongoose = require("mongoose");

const travelSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100,
  },
  description: {
    type: String,
    required: true,
    maxlength: 2000,
  },
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  location: {
    name: {
      type: String,
      required: true,
    },
    coordinates: {
      lat: {
        type: Number,
        required: true,
      },
      lng: {
        type: Number,
        required: true,
      },
    },
    country: String,
    city: String,
  },
  images: [
    {
      url: String,
      caption: String,
      uploadedAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  cost: {
    amount: {
      type: Number,
      min: 0,
    },
    currency: {
      type: String,
      default: "RUB",
    },
    description: String,
  },
  culturalHeritage: [
    {
      name: String,
      description: String,
      visited: {
        type: Boolean,
        default: false,
      },
    },
  ],
  placesToVisit: [
    {
      name: String,
      description: String,
      category: String,
    },
  ],
  ratings: {
    transportation: {
      type: Number,
      min: 1,
      max: 5,
    },
    safety: {
      type: Number,
      min: 1,
      max: 5,
    },
    popularity: {
      type: Number,
      min: 1,
      max: 5,
    },
    nature: {
      type: Number,
      min: 1,
      max: 5,
    },
  },
  startDate: {
    type: Date,
    required: true,
  },
  endDate: {
    type: Date,
    required: true,
  },
  tags: [String],
  isPublic: {
    type: Boolean,
    default: true,
  },
  likes: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  ],
  comments: [
    {
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
      text: {
        type: String,
        required: true,
        maxlength: 500,
      },
      createdAt: {
        type: Date,
        default: Date.now,
      },
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Индексы для быстрого поиска
travelSchema.index({ title: "text", description: "text" });
travelSchema.index({ "location.coordinates": "2dsphere" });

// Обновление даты изменения перед сохранением
travelSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model("Travel", travelSchema);
