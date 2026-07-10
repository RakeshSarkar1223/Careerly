import express from 'express'
import type { Request, Response } from 'express';
import status from 'http-status'
const app = express();

app.use(express.json());

app.get("/test", (req : Request, res : Response) => {
    res.status(status.OK).send("App is running");
})

export default app;