import "dotenv/config";

import express from "express";
import accountRouter from "modules/account/account.routes.js";

const PORT = process.env.PORT;

const app = express();

app.use(express.json());

app.use("/accounts", accountRouter);

app.listen(Number(PORT), () => {
  console.info(`App listening on port: ${PORT}`);
});
