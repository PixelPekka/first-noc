const express = require("express");
const fs = require("fs");
const csv = require("csv-parser");
const cors = require("cors");
const CASE_CSV_HEADER =
  "caseId,alertId,deviceName,alertType,severity,status,active,ip,timestamp,createdAt,remark\n";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

// Load CSV data into memory
let alerts = [];

fs.createReadStream("./noc_alert_dataset.csv")
  .pipe(csv())
  .on("data", (row) => {
    alerts.push(row);
  })
  .on("end", () => {
    console.log("CSV file successfully loaded");
  });

/**
* GET all alerts
*/
app.get("/api/alerts", (req, res) => {
  res.json({
    count: alerts.length,
    data: alerts,
  });
});

/**
* Filter by severity
* /api/alerts/severity?level=High
*/
app.get("/api/alerts/severity", (req, res) => {
  const level = req.query.level;

  if (!level) {
    return res.status(400).json({ message: "severity level required" });
  }

  const filtered = alerts.filter(
    (a) => a.Severity.toLowerCase() === level.toLowerCase()
  );

  res.json({
    count: filtered.length,
    data: filtered,
  });
});

/**
* Filter by device type
* /api/alerts/device?type=Server
*/
app.get("/api/alerts/device", (req, res) => {
  const type = req.query.type;

  if (!type) {
    return res.status(400).json({ message: "device type required" });
  }

  const filtered = alerts.filter(
    (a) => a["Device Type"].toLowerCase() === type.toLowerCase()
  );

  res.json({
    count: filtered.length,
    data: filtered,
  });
});

/**
* Health check
*/
app.get("/", (req, res) => {
  res.send("NOC Alert API is running 🚀");
});

app.post("/api/create_case", (req, res) => {
  const {
    caseId,
    alertId,
    deviceName,
    alertType,
    severity,
    status,
    active,
    ip,
    timestamp,
    createdAt,
    remark,
  } = req.body;

  const filePath = "./cases.csv";

  const header =
    "caseId,alertId,deviceName,alertType,severity,status,active,ip,timestamp,createdAt,remark\n";

  const row =
    `${caseId},${alertId},${deviceName},${alertType},${severity},${status},true,${ip},${timestamp},${createdAt},${remark || ""}\n`;

  fs.stat(filePath, (err, stats) => {
    // File does not exist OR is empty
    if (err || stats.size === 0) {
      fs.writeFile(filePath, header + row, (writeErr) => {
        if (writeErr) {
          return res.status(500).json({
            message: "Failed to save case",
          });
        }

        res.json({
          message: "Case saved successfully",
        });
      });
    } else {
      // File already has data
      fs.appendFile(filePath, row, (appendErr) => {
        if (appendErr) {
          return res.status(500).json({
            message: "Failed to save case",
          });
        }

        res.json({
          message: "Case saved successfully",
        });
      });
    }
  });
});


app.get("/api/list_cases", (req, res) => {
  let cases = [];

  fs.createReadStream("./cases.csv")
    .pipe(csv())
    .on("data", (row) => {
      cases.push(row);
    })
    .on("end", () => {
      console.log("Cases loaded successfully");

      res.json({
        count: cases.length,
        data: cases,
      });
    })
    .on("error", (err) => {
      console.error(err);

      res.status(500).json({
        message: "Failed to load cases",
      });
    });
});

app.put("/api/case/:caseId/remark", (req, res) => {
  const caseId = req.params.caseId;
  const { remark } = req.body;

  let cases = [];

  fs.createReadStream("./cases.csv")
    .pipe(csv())
    .on("data", (row) => {
      cases.push(row);
    })
    .on("end", () => {

      const foundCase = cases.find(
        (c) => c.caseId === caseId
      );

      if (!foundCase) {
        return res.status(404).json({
          message: "Case not found",
        });
      }

      foundCase.remark = remark;

      let csvContent =
        CASE_CSV_HEADER;

      cases.forEach((c) => {
        csvContent +=
          `${c.caseId},${c.alertId},${c.deviceName},${c.alertType},${c.severity},${c.status},true,${c.ip},${c.timestamp},${c.createdAt},${c.remark || ""}\n`;
      });

      fs.writeFile("./cases.csv", csvContent, (err) => {
        if (err) {
          return res.status(500).json({
            message: "Failed to update remark",
          });
        }

        res.json({
          message: "Remark updated successfully",
        });
      });

    });
});


app.put("/api/case/:caseId/dismiss", (req, res) => {
  const caseId = req.params.caseId;

  let cases = [];

  fs.createReadStream("./cases.csv")
    .pipe(csv())
    .on("data", (row) => {
      cases.push(row);
    })
    .on("end", () => {

      const foundCase = cases.find(
        (c) => c.caseId === caseId
      );

      if (!foundCase) {
        return res.status(404).json({
          message: "Case not found",
        });
      }

      foundCase.active = "false";
      foundCase.status = "Closed";

      let csvContent =
        CASE_CSV_HEADER;

      cases.forEach((c) => {
        csvContent +=
          `${c.caseId},${c.alertId},${c.deviceName},${c.alertType},${c.severity},${c.status},${c.active},${c.ip},${c.timestamp},${c.createdAt},${c.remark || ""}\n`;
      });

      fs.writeFile("./cases.csv", csvContent, (err) => {
        if (err) {
          return res.status(500).json({
            message: "Failed to dismiss case",
          });
        }

        res.json({
          message: "Case dismissed successfully",
        });
      });

    });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});