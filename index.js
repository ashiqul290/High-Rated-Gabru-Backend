require("dotenv").config();
const express = require("express");
const { dbConfig } = require("./config/db.config");
const { globalErrorHendleing } = require("./utils/globalErrorHendleing");
const router = require("./routes");
const session = require("express-session");
const { MongoStore } = require("connect-mongo");
const app = express();
const port = process.env.PORT;

dbConfig();
app.use(express.static("uploads"));
app.use(express.json());

// ✅ SESSION MUST BE BEFORE ROUTES
app.use(
  session({
    store: MongoStore.create({
      mongoUrl: process.env.DATABASE_URL,
      collectionName: "sessions",
    }),
    name: "elma_sid",
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: false, // HTTPS হলে true
      sameSite: "lax",
    },
  }),
);

// ✅ ROUTES AFTER SESSION
app.use("/api/v1", router);

app.use(globalErrorHendleing);

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
