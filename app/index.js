require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const multer = require("multer");
const Minio = require("minio");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

const upload = multer({ storage: multer.memoryStorage() });

const db = mysql.createConnection({
  host: "mysql",
  user: "root",
  password: process.env.MYSQL_ROOT_PASSWORD,
  database: process.env.MYSQL_DATABASE
});

db.connect((err) => {
  if (err) {
    console.log(err);
  } else {
    console.log("Database berhasil terhubung!");
  }
});

const minioClient = new Minio.Client({
  endPoint: "minio",
  port: 9000,
  useSSL: false,
  accessKey: process.env.MINIO_ROOT_USER,
  secretKey: process.env.MINIO_ROOT_PASSWORD
});

app.get("/", (req, res) => {

  db.query("SELECT * FROM mahasiswa", (err, results) => {

    let html = `
      <h1>Data Mahasiswa</h1>

      <form method="POST" action="/add" enctype="multipart/form-data">
        <input type="text" name="nama" placeholder="Nama" required>
        <input type="text" name="nim" placeholder="NIM" required>
        <input type="file" name="foto" required>
        <button type="submit">Tambah</button>
      </form>

      <hr>
    `;

    results.forEach((mhs) => {

      html += `
        <p>
          ${mhs.nama} - ${mhs.nim}
          <br>
          File:
          <a href="http://localhost:9000/uploads/${mhs.file}" target="_blank">
            ${mhs.file}
          </a>
        </p>
      `;
    });

    res.send(html);

  });

});

app.post("/add", upload.single("foto"), (req, res) => {

  const { nama, nim } = req.body;

  const file = req.file;

  const fileName = Date.now() + "-" + file.originalname;

  minioClient.putObject(
    "uploads",
    fileName,
    file.buffer,
    (err) => {

      if (err) {
        return res.send("Upload gagal");
      }

      db.query(
        "INSERT INTO mahasiswa (nama, nim, file) VALUES (?, ?, ?)",
        [nama, nim, fileName],
        (err) => {

          if (err) {
            res.send("Database gagal");
          } else {
            res.redirect("/");
          }

        }
      );

    }
  );

});

app.listen(3000, () => {
  console.log("Server berjalan di port 3000");
});
