# Otp-Verification-Using-Redis

A full-stack OTP (One-Time Password) email verification system built with React on the frontend and Express + Redis on the backend.

Features

Generate and store a 6-digit OTP tied to an email address
OTP expires automatically after 30 seconds (via Redis TTL)
Verify OTP with clear success/error feedback
Clean, responsive UI with step-based flow


Tech Stack
LayerTechnologyFrontendReact, AxiosBackendNode.js, ExpressStorageRedis (via ioredis)

Project Structure
├── client/               # React frontend
│   └── src/
│       └── App.jsx
├── server/               # Express backend
│   └── index.js
└── README.md

Prerequisites

Node.js v18+
Redis running locally on default port 6379


Getting Started
1. Clone the repository
bashgit clone https://github.com/your-username/your-repo-name.git
cd your-repo-name

3. Start the backend
bashcd server
npm install
node index.js
Server runs at http://localhost:5000

5. Start the frontend
bashcd client
npm install
npm start
App runs at http://localhost:3000

7. Make sure Redis is running
**bash# macOS (Homebrew)**
brew services start redis
**# Ubuntu/Debian**
sudo systemctl start redis
# Windows (via WSL or Docker)
docker run -d -p 6379:6379 redis

API Reference
POST /api/send-otp
Generates a 6-digit OTP and stores it in Redis with a 30-second TTL.
Request body:
json{ "email": "user@example.com" }
Response:
json{ "message": "OTP sent successfully" }

Note: The OTP is currently logged to the server console. Integrate an email provider (e.g. Nodemailer, SendGrid) to send it to the user's inbox.


POST /api/verify-otp
Verifies the submitted OTP against the stored value.
Request body:
json{ "email": "user@example.com", "otp": "482910" }
Responses:
StatusMeaning200OTP verified successfully400OTP expired or missing fields401OTP does not match500Internal server error

How It Works

User enters their email and clicks Send OTP
The backend generates a random 6-digit OTP and stores it in Redis under the user's email key with a 30-second expiry
User enters the OTP and clicks Verify OTP
The backend retrieves the stored OTP from Redis and compares it with the submitted value
On match, the user is verified; on mismatch or expiry, an error is returned
