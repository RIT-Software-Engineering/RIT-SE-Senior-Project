/**
 *  !! FOR DEV USE ONLY !!
 *
 *  Contains functions useful for rapidly resetting database schema and inserting dummy info during development
 */

const fs = require("fs");
const path = require("path");
const DBHandler = require("./server/database/db");
let db = new DBHandler();
const Logger = require("./server/logger");

const table_sql_path = path.join(__dirname, "server", "database", "table_sql");
const dummy_data_path = path.join(__dirname, "server", "database", "test_data");

// Define dummy files that should be preserved during reset
const PRESERVE_FILES = [
  "resource/archivePosters/dummy/groweasy_thumb.png",
  "resource/archivePosters/dummy/smartspark_thumb.png",
  "resource/archivePosters/dummy/techtitan_thumb.png",
  "resource/archivePosters/dummy/pulseflow_thumb.png",
  "resource/archivePosters/dummy/echocraft_thumb.png",
  "resource/archivePosters/dummy/seismowave_thumb.png",
  "resource/archivePosters/dummy/solartrack_thumb.png",
  "resource/archivePosters/dummy/mentormatch_thumb.png",
  "resource/archivePosters/dummy/medicare_thumb.png",
  "resource/archivePosters/dummy/finguard_thumb.png",
  "resource/archivePosters/dummy/agrosense_thumb.png",
  "resource/archivePosters/dummy/cargoroute_thumb.png",
  "resource/archivePosters/dummy/skillpath_thumb.png",
  "resource/archivePosters/dummy/gridvolt_thumb.png",
  "resource/archivePosters/dummy/lexclause_thumb.png",
  "resource/archivePosters/dummy/vaultzero_thumb.png",
  "resource/archivePosters/dummy/proptwin_thumb.png",
  "resource/archivePosters/dummy/quakewatch_thumb.png",
  "resource/archivePosters/dummy/aerosim_thumb.png",
  "resource/archivePosters/dummy/signbridge_thumb.png",
  "resource/archivePosters/dummy/roboarm_thumb.png",
  "resource/archivePosters/dummy/biobanks_thumb.png",
  "resource/archivePosters/dummy/questforge_thumb.png",
  "resource/archivePosters/dummy/grantpulse_thumb.png",
  "resource/archivePosters/dummy/hydroguard_thumb.png",
  "resource/archivePosters/dummy/ecoledger_thumb.png",
  "resource/archivePosters/dummy/pcbcheck_thumb.png",
  "resource/archivePosters/dummy/shiftsync_thumb.png",
  "resource/archivePosters/dummy/creditflow_thumb.png",
  "resource/archivePosters/dummy/radiodispatch_thumb.png",
  "resource/archivePosters/dummy/trailmate_thumb.png",
  "resource/archivePosters/dummy/phishnet_thumb.png",
  "resource/archivePosters/dummy/pantrychef_thumb.png",
  "resource/archivePosters/dummy/actuaryiq_thumb.png",
  "resource/archivePosters/dummy/tenantease_thumb.png",
  "resource/archivePosters/dummy/gaitlab_thumb.png",
  "resource/archivePosters/dummy/docketbrief_thumb.png",
  "resource/archivePosters/dummy/shelfsense_thumb.png",
  "resource/archivePosters/dummy/reefscan_thumb.png",
  "resource/archivePosters/dummy/freightbid_thumb.png",
  "resource/archivePosters/dummy/docuspec_thumb.png",
  "resource/archivePosters/dummy/transitpulse_thumb.png",
  "resource/archivePosters/dummy/batteryguard_thumb.png",
  "resource/archivePosters/dummy/medsupply_thumb.png",
  "resource/archivePosters/dummy/lecturesync_thumb.png",
  "resource/archivePosters/dummy/blueprintbim_thumb.png",
  "resource/archivePosters/dummy/trialmatch_thumb.png",
  "resource/archivePosters/dummy/incidentops_thumb.png",
  "resource/archivePosters/dummy/patentscout_thumb.png",
  "resource/archivePosters/dummy/netshield_thumb.png",
  "resource/archivePosters/dummy/boardpulse_thumb.png",
  "resource/archivePosters/dummy/openlicense_thumb.png",
  "resource/archivePosters/dummy/gridalert_thumb.png",
  "resource/archivePosters/dummy/medscript_thumb.png",
  "resource/archivePosters/dummy/thermoscan_thumb.png",
  "resource/archivePosters/dummy/royaltysplit_thumb.png",
  "resource/archivePosters/dummy/memodeck_thumb.png",
  "resource/archivePosters/dummy/vettriage_thumb.png",
  "resource/archivePosters/dummy/supplygraph_thumb.png",
  "resource/archivePosters/dummy/threatbrief_thumb.png",
  "resource/archiveVideos/trendtide-real-time-market-trend-prediction-dashboard-video",
];

async function dropAllTables() {
  const sql = `
    SELECT name
    FROM sqlite_master
    WHERE type = 'table'
      AND name NOT LIKE 'sqlite_%';
  `;

  const values = await db.query(sql);

  for (const obj of values) {
    try {
      await db.query(`DROP TABLE IF EXISTS ${obj.name};`);
    } catch (err) {
      throw `${obj.name} : ${err}`;
    }
  }
}

async function createAllTables() {
  const files = await fs.promises.readdir(table_sql_path);

  const sqlFiles = files
    .filter((file) => file.toString() !== "create_all_tables.sql")
    .filter((file) => file.toString().endsWith(".sql"));

  for (const file of sqlFiles) {
    const sql = await fs.promises.readFile(
      path.join(table_sql_path, file),
      "utf8",
    );

    try {
      await db.query(sql);
    } catch (err) {
      throw `${file} : ${err}`;
    }
  }
}

async function populateDummyData() {
  const files = await fs.promises.readdir(dummy_data_path);

  const sqlFiles = files
    .filter((file) => file.toString() !== "fill_test_data.sql")
    .filter((file) => file.toString().endsWith(".sql"));

  for (const file of sqlFiles) {
    const sql = await fs.promises.readFile(
      path.join(dummy_data_path, file),
      "utf8",
    );

    try {
      await db.query(sql);
    } catch (err) {
      throw `${file} : ${err}`;
    }
  }
}

function clearUploadedFiles() {
  return new Promise((resolve, reject) => {
    try {
      Logger.log("Starting file system cleanup");

      // Directories to clean
      const directoriesToClean = [
        path.join(__dirname, "resource"),
        path.join(__dirname, "server", "project_docs"),
      ];

      // Function to recursively get all files in a directory
      function getAllFiles(dirPath, arrayOfFiles = []) {
        if (!fs.existsSync(dirPath)) {
          return arrayOfFiles;
        }

        const files = fs.readdirSync(dirPath);

        files.forEach((file) => {
          const fullPath = path.join(dirPath, file);
          if (fs.statSync(fullPath).isDirectory()) {
            arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
          } else {
            arrayOfFiles.push(fullPath);
          }
        });

        return arrayOfFiles;
      }

      // Convert preserve paths to absolute paths for comparison
      const preserveAbsolute = PRESERVE_FILES.map((filePath) =>
        path.join(__dirname, filePath),
      );

      directoriesToClean.forEach((dirToClean) => {
        if (fs.existsSync(dirToClean)) {
          const allFiles = getAllFiles(dirToClean);

          // Delete files that are not in the preserve list
          allFiles.forEach((filePath) => {
            const shouldPreserve = preserveAbsolute.some(
              (preservePath) =>
                path.normalize(filePath) === path.normalize(preservePath),
            );

            if (!shouldPreserve) {
              try {
                fs.unlinkSync(filePath);
                Logger.log(`Deleted file: ${filePath}`);
              } catch (err) {
                Logger.log(`Failed to delete file ${filePath}: ${err.message}`);
              }
            }
          });

          // Remove empty directories
          function removeEmptyDirs(dirPath) {
            if (!fs.existsSync(dirPath)) return;

            const files = fs.readdirSync(dirPath);
            if (files.length === 0) {
              // Don't delete the main directories or dummy directory
              const relativePath = path.relative(__dirname, dirPath);
              const mainDirs = [
                "resource",
                path.join("resource", "archivePosters"),
                path.join("resource", "archiveImages"),
                path.join("resource", "archiveVideos"),
                path.join("server", "project_docs"),
              ];

              const shouldPreserveDir =
                mainDirs.some(
                  (mainDir) =>
                    path.normalize(relativePath) === path.normalize(mainDir),
                ) || relativePath.endsWith("dummy");

              if (!shouldPreserveDir) {
                try {
                  fs.rmdirSync(dirPath);
                  Logger.log(`Removed empty directory: ${dirPath}`);
                  // Recursively check parent directory
                  removeEmptyDirs(path.dirname(dirPath));
                } catch (err) {
                  Logger.log(
                    `Failed to remove directory ${dirPath}: ${err.message}`,
                  );
                }
              }
            } else {
              files.forEach((file) => {
                const fullPath = path.join(dirPath, file);
                if (fs.statSync(fullPath).isDirectory()) {
                  removeEmptyDirs(fullPath);
                }
              });
            }
          }

          // Clean up empty directories
          removeEmptyDirs(dirToClean);
        }
      });

      Logger.log("File system cleanup completed");
      resolve();
    } catch (error) {
      Logger.log(`File system cleanup error: ${error.message}`);
      reject(error);
    }
  });
}

async function redeployDatabase() {
  try {
    Logger.log("Starting database redeploy");
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "TRYING TO RESET DATABASE ON THE PRODUCTION SERVER, COMMENT OUT THIS CHECK TO RESET DATABASE ON PRODUCTION",
      );
    }
    await dropAllTables();
    await createAllTables();
    await clearUploadedFiles(); // Clear uploaded files before populating dummy data
    await populateDummyData();
    Logger.log("Done redeploying database");
  } catch (error) {
    console.error(error);
    throw error; // Re-throw to ensure the API route can handle the error properly
  }
}

module.exports = redeployDatabase;
