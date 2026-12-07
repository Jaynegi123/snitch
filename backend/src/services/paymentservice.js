import Razorpay from "razorpay";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, "../../.env") });

const getRazorpayInstance = () => {
  const key_id =
    process.env.Razorpaykeyid ||
    process.env.RAZORPAY_KEY_ID ||
    process.env.RAZORPAY_KEYID;
  const key_secret =
    process.env.Razorpaysecret ||
    process.env.RAZORPAY_KEY_SECRET ||
    process.env.RAZORPAY_SECRET;

  if (!key_id || !key_secret) {
    throw new Error(
      "Razorpay credentials ('Razorpaykeyid' and 'Razorpaysecret') are missing in .env"
    );
  }

  return new Razorpay({
    key_id,
    key_secret,
  });
};

const createorder = async ({ amount, currency = "INR" }) => {
  const razorpay = getRazorpayInstance();
  const options = {
    amount: amount * 100,
    currency,
  };
  const order = await razorpay.orders.create(options);
  return order;
};

export default createorder;
