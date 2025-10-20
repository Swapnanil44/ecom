// lib/registerModels.ts
// Import all models to ensure they're registered with Mongoose
import '@/models/user';
import '@/models/address';
// Add other models here as you create them
// import '@/models/order';
// import '@/models/product';

export default function registerModels() {
  // This function doesn't need to do anything
  // Just importing this file ensures all models are registered
}