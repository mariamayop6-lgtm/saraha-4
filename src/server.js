
import express from "express";
import mongoose from "mongoose";
import "./common/db/connection.js";

import { userRouter } from "./app/user.route.js";
import { authRouter } from "./app/auth.route.js";
import { messageRouter } from "./app/message.route.js";

import cors from "cors";
import { rateLimiter } from "./common/rate-limiter/rate-limiter.js";
import { globalErrorrHandler } from "./common/db/errorr/global-error-handler.js";
import { toMS } from "./common/db/time.js";
import helmet from "helmet";

const app = express();

app.use(helmet());

app.get("/ka3bora", (req, res) => {
    res.sendFile("C:\\Users\\Hi-Tech\\Desktop\\saraha\\src\\script.html");
});

app.use(express.json());

const limiter = rateLimiter({
    windowMs: toMS(1, "m"),
    limit: 3,
    standardHeaders: "draft-7",
    handler: function (req, res, next) {
        res.status(this.statusCode).json({
            message: this.message,
            success: false
        });
    }
});

app.use(
    ["/api/auth/send-otp", "/api/auth/login"],
    limiter
);

app.use(cors({
    origin: [
        "http://localhost:3000",
        "http://localhost:3001"
    ]
}));

app.use("/uploads", express.static("uploads"));

app.use("/api/users", userRouter);
app.use("/api/auth", authRouter);
app.use("/api/messages", messageRouter);

app.use(globalErrorrHandler);

const server = app.listen(3000, () => {
    console.log("Server is running on port 3000");
});

const shutdown = async () => {
    await mongoose.disconnect();

    server.close(() => {
        process.exit(0);
    });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
