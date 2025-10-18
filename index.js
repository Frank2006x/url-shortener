// index.js
import express from "express";
import { nanoid } from "nanoid";
import validator from "validator";
import fs from "fs";

const app = express();
const PORT = 3000;
app.use(express.json());

const DATA_FILE = "urls.json";


let urlData = {};
if (fs.existsSync(DATA_FILE)) {
  urlData = JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
}


app.post("/shorten", (req, res) => {
  const { longUrl } = req.body;


  if (!longUrl || !validator.isURL(longUrl, { require_protocol: true })) {
    return res.status(400).json({ error: "Invalid URL" });
  }


  const existing = Object.entries(urlData).find(([_, v]) => v.longUrl === longUrl);
  if (existing) {
    return res.json({ shortCode: existing[0], shortUrl: `http://localhost:${PORT}/${existing[0]}` });
  }

  
  const shortCode = nanoid(6);
  urlData[shortCode] = { longUrl, clicks: 0 };
  fs.writeFileSync(DATA_FILE, JSON.stringify(urlData, null, 2));

  res.json({ shortCode, shortUrl: `http://localhost:${PORT}/${shortCode}` });
});


app.get("/:code", (req, res) => {
  const code = req.params.code;

  if (!urlData[code]) {
    return res.status(404).send("Short URL not found");
  }

  urlData[code].clicks += 1;
  fs.writeFileSync(DATA_FILE, JSON.stringify(urlData, null, 2));

  res.redirect(urlData[code].longUrl);
});


app.get("/stats/:code", (req, res) => {
  const code = req.params.code;
  const entry = urlData[code];

  if (!entry) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  res.json({
    longUrl: entry.longUrl,
    clicks: entry.clicks,
  });
});

app.listen(PORT, () => console.log(` Server running at http://localhost:${PORT}`));
