import express from "express";
import Redis from "ioredis";
import cors from "cors";

const app = express();
const client = new Redis();

app.use(cors());
app.use(express.json()); // IMPORTANT


function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000); 
}

// SEND OTP
app.post("/api/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({ message: "Email is required" });
    }

    const otp = generateOTP();

    await client.set(email, otp);
    await client.expire(email, 30);

    console.log("OTP:", otp);

    return res.status(200).json({
      message: "OTP sent successfully",
    });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});


app.post("/api/verify-otp", async (req, res) => {
  try {
  
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ message: "Missing fields" });
    }

    const storedOtp = await client.get(email);

    if (!storedOtp) {
      return res.status(400).json({ message: "OTP expired" });
    }

    if (storedOtp === otp.toString()) {
    
      return res.status(200).json({ message: "OTP verified" });
    }

    return res.status(401).json({ message: "Invalid OTP" });
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});