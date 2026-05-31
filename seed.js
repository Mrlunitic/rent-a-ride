import mongoose from "mongoose";
import dotenv from "dotenv";
import { v4 as uuidv4 } from "uuid";

// Mocking the model because importing from backend might be tricky depending on paths
const MasterDataSchema = new mongoose.Schema({
  id: String,
  district: String,
  location: String,
  type: String,
  model: String,
  variant: String,
  brand: String,
});

const MasterData = mongoose.model("MasterData", MasterDataSchema, "masterdatas");

const dummyData = [
  // kochi
  { id: uuidv4(), district: "Kochi", location: "kalamassery : skoda service", type: "location" },
  { id: uuidv4(), district: "Kochi", location: "kalamassery : volkswagen", type: "location" },
  { id: uuidv4(), district: "Kochi", location: "cheranallur : volkswagen", type: "location" },
  // kottayam
  { id: uuidv4(), district: "Kottayam", location: "ettumanoor : skoda service", type: "location" },
  { id: uuidv4(), district: "Kottayam", location: "kottayam : railway station", type: "location" },
  { id: uuidv4(), district: "Kottayam", location: "thellakom : volkswagen", type: "location" },
  // trivandrum
  { id: uuidv4(), district: "Trivandrum", location: "Nh 66 bybass : kochuveli railway station", type: "location" },
  { id: uuidv4(), district: "Trivandrum", location: "tampanur : central railway station", type: "location" },
  { id: uuidv4(), district: "Trivandrum", location: "kazhakootam : railway station", type: "location" },
  // thrissur
  { id: uuidv4(), district: "Thrissur", location: "thrissur : railway station", type: "location" },
  { id: uuidv4(), district: "Thrissur", location: "valarkavu : near ganam theater", type: "location" },
  { id: uuidv4(), district: "Thrissur", location: "paliyekara : evm mg", type: "location" },
  // calicut
  { id: uuidv4(), district: "Calicut", location: "calicut : railway", type: "location" },
  { id: uuidv4(), district: "Calicut", location: "calicut : airport", type: "location" },
  { id: uuidv4(), district: "Calicut", location: "pavangad : evm nissan", type: "location" },
  // cars
  { id: uuidv4(), model: "Alto 800", variant: "manual", type: "car", brand: "maruthi" },
  { id: uuidv4(), model: "Alto 800", variant: "automatic", type: "car", brand: "maruthi" },
  { id: uuidv4(), model: "SKODA SLAVIA PETROL AT", variant: "automatic", type: "car", brand: "maruthi" },
  { id: uuidv4(), model: "NISSAN MAGNITE PETROL MT", variant: "manual", type: "car", brand: "nissan" },
  { id: uuidv4(), model: "SKODA KUSHAQ Petrol MT", variant: "manual", type: "car", brand: "skoda" },
  { id: uuidv4(), model: "SKODA KUSHAQ Petrol AT", variant: "automatic", type: "car", brand: "skoda" },
  { id: uuidv4(), model: "MG HECTOR Petrol MT", variant: "manual", type: "car", brand: "mg" },
  { id: uuidv4(), model: "MG HECTOR Petrol AT", variant: "automatic", type: "car", brand: "mg" },
  { id: uuidv4(), model: "MG HECTOR Diesel MT", variant: "manual", type: "car", brand: "mg" },
  { id: uuidv4(), model: "NISSAN TERRANO Diesel MT", variant: "manual", type: "car", brand: "nissan" },
  { id: uuidv4(), model: "NISSAN KICKS Petrol MT", variant: "manual", type: "car", brand: "nissan" },
  { id: uuidv4(), model: "NISSAN KICKS Petrol AT", variant: "manual", type: "car", brand: "nissan" },
  { id: uuidv4(), model: "VW TAIGUN Petrol MT", variant: "manual", type: "car", brand: "volkswagen" },
  { id: uuidv4(), model: "NISSAN MAGNITE Petrol MT", variant: "manual", type: "car", brand: "nissan" },
  { id: uuidv4(), model: "HYUNDAI ALCAZAR Diesel AT", variant: "automatic", type: "car", brand: "hyundai" },
  { id: uuidv4(), model: "CITROEN C3 Petrol MT", variant: "automatic", type: "car", brand: "citroen" },
  { id: uuidv4(), model: "ISUZU MUX Diesel AT", variant: "automatic", type: "car", brand: "isuzu" },
  { id: uuidv4(), model: "MG HECTOR PLUS Petrol MT", variant: "manual", type: "car", brand: "mg" },
  { id: uuidv4(), model: "MG HECTOR PLUS Petrol AT", variant: "automatic", type: "car", brand: "mg" },
  { id: uuidv4(), model: "MG HECTOR PLUS Diesel MT", variant: "manual", type: "car", brand: "mg" },
];

async function seed() {
  try {
    const mongoUri = "mongodb://127.0.0.1:27017/rent_a_ride";
    console.log("Connecting to:", mongoUri);
    await mongoose.connect(mongoUri);
    console.log("Connected to MongoDB.");

    await MasterData.deleteMany({});
    console.log("Cleared existing data.");

    await MasterData.insertMany(dummyData);
    console.log("Dummy data inserted successfully.");
  } catch (error) {
    console.error("Error seeding data:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
  }
}

seed();
