const express = require("express");
const request = require("request");
const app = express();

const TARGET = "https://play-cs.com";

app.use((req, res) => {
  const url = TARGET + req.url;

  // CORS ve güvenlik engellerini kaldır
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "*");
  res.setHeader("Access-Control-Allow-Methods", "*");

  req
    .pipe(
      request({
        url: url,
        followRedirect: true,
        rejectUnauthorized: false, // sertifika hatalarını es geç
      })
    )
    .pipe(res);
});

app.listen(3000, () => {
  console.log("Reverse proxy aktif → http://localhost:3000");
});
