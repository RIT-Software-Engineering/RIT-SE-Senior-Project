/**
 * Main entry point for the SE Senior Project web server
 * @author Tom Amaral <txa2269@rit.edu>
 */

/**
 * FOR DEVELOPMENT USE ONLY
 */
const redeployDatabase = require("./db_setup");

/**
 * Starts the server, ensuring the database is created before routing
 */
async function startServer() {
  // Uncomment to reset the database during development.
  //await redeployDatabase();

  // This is here because saml_routes needs to be initialized after the express.urlencoded() middleware to be able to process Shibboleth logins
  const routing = require("./server/routing/index");

  // Attach route handlers
  app.use("/", routing);
  app.use(errorHandler); // Handles all backend errors, MUST BE IMPLEMENTED LAST
  app.listen(port);
}
("use strict");
// Leave importing dotenv as the topmost thing
const fs = require("fs");
const path = require("path");
const dotenv = require("dotenv");

const envPaths = [
  path.join(__dirname, ".env"),
  path.join(__dirname, "..", ".env"),
];

const envPath = envPaths.find((file) => fs.existsSync(file));

if (!envPath) {
  console.error("No .env file found in:", envPaths);
} else {
  const result = dotenv.config({ path: envPath });

  if (result.error) {
    console.error("Failed to load .env:", result.error.message);
  }
}

// Imports
const express = require("express");
const cors = require("cors");
const app = express();
const fileupload = require("express-fileupload");
const cookieParser = require("cookie-parser");
const errorHandler = require("./server/error_handler");
// Constants
const port = process.env.PORT;

// Setup CORS policies
// TODO-IMPORTANT: LOOK FOR BEST PRACTICE CORS POLICIES
// Basic setup found here: https://www.positronx.io/express-cors-tutorial/
app.use(function (req, res, next) {
  // res.header("Access-Control-Allow-Origin", "*");
  // res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");

  // Required for SSO authentication
  // TODO: This may no longer be needed because of our cors policy lower down "credentials: true".
  res.header("Access-Control-Allow-Credentials", "true");

  next();
});
app.use(
  cors({
    origin: process.env.BASE_URL || "http://localhost:3000",
    credentials: true,
  }),
);

// Set up body parsing and file upload configurations
app.use(express.urlencoded({ extended: true })); // replaces bodyParser.urlencoded since bodyParser is depreciated
app.use(cookieParser());
app.use(express.json());
app.use(
  fileupload({
    safeFileNames: true,
    preserveExtension: 4,
  }),
);

// Fix for the Content Editor on local development TODO/Important check if there is a better fix and if it breaks in live live
app.use("/resource", express.static(path.join(__dirname, "resource")));

// Serve static files from doc directory TODO/check if this is needed
app.use("/doc", express.static(path.join(__dirname, "doc")));

startServer();
