import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { S3Client, PutObjectCommand, GetObjectCommand } from "@aws-sdk/client-s3";
import { LambdaClient, InvokeCommand } from "@aws-sdk/client-lambda";
import axios from "axios";

dotenv.config();

const s3Client = new S3Client({ region: "ap-south-1" });
const lambdaClient = new LambdaClient({ region: "ap-south-1" });

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/v1/register", async (req, res) => {
    try {
        const { username, email, password } = req.body;

        const folderCommand = new PutObjectCommand({
            Bucket: process.env.BUCKET_NAME,
            Key: `${username}_anime/`,
        });
        await s3Client.send(folderCommand);

        const jsonCommand = new PutObjectCommand({
            Bucket: process.env.BUCKET_NAME,
            Key: `${username}_anime/list.json`,
            Body: JSON.stringify([]),
            ContentType: "application/json",
        });
        await s3Client.send(jsonCommand);

        const emailCommand = new PutObjectCommand({
            Bucket: process.env.BUCKET_NAME,
            Key: `${username}_anime/email.txt`,
            Body: email,
            ContentType: "text/plain",
        });
        await s3Client.send(emailCommand);

        return res
            .status(201)
            .json({ message: "User registered successfully ✅" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "S3 upload failed" });
    }
});

app.get("/api/v1/animesStreamingWeek", async (req, res) => {
    try {
        const date = new Date();
        const oneJan = new Date(date.getFullYear(), 0, 1);
        const numDays = Math.floor((date - oneJan) / (24 * 60 * 60 * 1000));
        const week = Math.ceil((date.getDay() + 1 + numDays) / 7);
        const year = date.getFullYear();

        const response = await axios.get(`https://animeschedule.net/api/v3/timetables?year=${year}&week=${week}`, {
            headers: { Authorization: `Bearer ${process.env.API_AUTH_TOKEN}` },
            timeout: 10000
        })

        const data = response.data.slice(0, 20);
        const filtered = data.map(({ title, route, imageVersionRoute }) => ({
            title,
            route,
            imageVersionRoute: `${process.env.IMAGE_BASE_PATH}${imageVersionRoute}`
        }));

        res.status(200).json(filtered);
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Failed to fetch episodes airing today" });
    }
})

const streamToString = (stream) =>
    new Promise((resolve, reject) => {
        const chunks = [];
        stream.on("data", (chunk) => chunks.push(chunk));
        stream.on("end", () => resolve(Buffer.concat(chunks).toString("utf-8")));
        stream.on("error", reject);
    });

app.post("/api/v1/subscribeToAnime", async (req, res) => {
    try {

        const username = req.body.username;
        const anime = req.body.anime;
        const getCommand = new GetObjectCommand({
            Bucket: process.env.BUCKET_NAME,
            Key: `${username}_anime/list.json`,
        });

        const response = await s3Client.send(getCommand);


        const fileContent = await streamToString(response.Body);
        const data = JSON.parse(fileContent);
        if (!data.includes(anime)) {
            data.push(anime);
        }

        await s3Client.send(
            new PutObjectCommand({
                Bucket: process.env.BUCKET_NAME,
                Key: `${username}_anime/list.json`,
                Body: JSON.stringify(data),
                ContentType: "application/json",
            })
        );

        return res
            .status(200)
            .json({ message: "Subscription updated successfully" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Failed to fetch subscriptions" });
    }
})

app.post("/api/v1/unsubscribeFromAnime", async (req, res) => {
    try {
        const username = req.body.username;
        const anime = req.body.anime;
        const getCommand = new GetObjectCommand({
            Bucket: process.env.BUCKET_NAME,
            Key: `${username}_anime/list.json`,
        });

        const response = await s3Client.send(getCommand);
        const fileContent = await streamToString(response.Body);
        let data = JSON.parse(fileContent);
        data = data.filter((a) => a !== anime);

        await s3Client.send(
            new PutObjectCommand({
                Bucket: process.env.BUCKET_NAME,
                Key: `${username}_anime/list.json`,
                Body: JSON.stringify(data),
                ContentType: "application/json",
            })
        );
        return res
            .status(200)
            .json({ message: "Unsubscribed successfully" });
    } catch (err) {
        console.error(err);
        return res.status(500).json({ error: "Failed to fetch subscriptions" });
    }
})

app.get("/api/v1/getSubscriptions", async (req, res) => {
    try {
        const username = req.query.username;

        if (!username) {
            return res.status(400).json({ error: "username is required" });
        }

        const getCommand = new GetObjectCommand({
            Bucket: process.env.BUCKET_NAME,
            Key: `${username}_anime/list.json`,
        });

        const response = await s3Client.send(getCommand);
        const fileContent = await streamToString(response.Body);

        res.status(200).json(JSON.parse(fileContent));
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to fetch subscriptions" });
    }
});

app.get("/api/v1/invokeLambda", async (req, res) => {
    try {
        const params = {
            FunctionName: "AnimeNotificationFunction",
            InvocationType: "RequestResponse",
            Payload: Buffer.from(JSON.stringify({})),
        };

        const command = new InvokeCommand(params);
        const response = await lambdaClient.send(command);

        const payloadString = Buffer.from(response.Payload).toString();

        res.status(200).json({ message: "Lambda invoked successfully", payload: JSON.parse(payloadString) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to invoke Lambda function" });
    }
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));
