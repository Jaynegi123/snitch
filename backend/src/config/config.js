import dotenv from "dotenv";

dotenv.config();

if (!process.env.MONGO_URI) {
  throw new Error("Mongo URI is not defined in the environment variables");
}

if (!process.env.JWT_secret) {
  throw new Error("JWT secret is not defined in the environment variables");
}

export const config = {
  MONGO_URI: process.env.MONGO_URI,
  JWT_secret: process.env.JWT_secret,
  googleclientid: process.env.googleclientid || process.env.GOOGLE_CLIENT_ID,
  googleclientsecret:
    process.env.googleclientsecret || process.env.GOOGLE_CLIENT_SECRET,
  imagekitpublicid: process.env.imagekitpublicid,
  imagekitprivateid: process.env.imagekitprivateid,
};
