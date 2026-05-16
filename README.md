# Docker Multi-Container Application

## Deskripsi Project

Project ini merupakan implementasi aplikasi multi-container menggunakan Docker Compose yang terdiri dari:

- Node.js App Service
- MySQL Database Service
- MinIO Object Storage Service

Aplikasi digunakan untuk:
- Menambahkan data mahasiswa
- Mengunggah file/foto
- Menyimpan data mahasiswa di MySQL
- Menyimpan file upload di MinIO

---

# Struktur Project

```bash
container-project/
│
├── app/
│   ├── Dockerfile
│   ├── index.js
│   ├── package.json
│
├── docker-compose.yml
├── .env.example
└── README.md
```

---

# Teknologi yang Digunakan

- Docker
- Docker Compose
- Node.js
- Express.js
- MySQL
- MinIO

---

# Cara Menjalankan Project

## 1. Clone / Download Project

```bash
git clone <repository-url>
```

atau extract file ZIP project.

---

## 2. Buat File .env

Salin file `.env.example` menjadi `.env`

```bash
cp .env.example .env
```

Isi konfigurasi sesuai kebutuhan.

Contoh:

```env
MYSQL_ROOT_PASSWORD=root123
MYSQL_DATABASE=akademik

MINIO_ROOT_USER=admin
MINIO_ROOT_PASSWORD=password123
```

---

## 3. Jalankan Docker Compose

```bash
docker compose up -d --build
```

---

## 4. Cek Container

```bash
docker ps
```

Pastikan container berikut berjalan:

- node_app
- mysql_db
- minio_storage

---

# Akses Aplikasi

## Web Application

URL:

```text
http://localhost:3000
```

atau:

```text
http://IP_VM:3000
```

---

## MinIO Dashboard

URL:

```text
http://localhost:9001
```

atau:

```text
http://IP_VM:9001
```

### Login MinIO

Username:

```text
admin
```

Password:

```text
password123
```

---

# Bucket MinIO

Bucket yang digunakan:

```text
uploads
```

File hasil upload mahasiswa akan disimpan pada bucket tersebut.

---

# Fitur Aplikasi

- Menambahkan data mahasiswa
- Upload file/foto mahasiswa
- Menampilkan daftar mahasiswa
- Penyimpanan data menggunakan MySQL
- Penyimpanan file menggunakan MinIO Object Storage

---

# Konfigurasi Docker

## Docker Network

Project menggunakan custom bridge network:

```text
app_network
```

Semua container saling terhubung menggunakan service name:

- mysql
- minio

---

## Docker Volume

Project menggunakan Docker Volume untuk persistensi data:

- mysql_data
- minio_data

Data database dan file upload tetap tersimpan meskipun container dihentikan.

---

# Bukti Pengujian

Berikut screenshot pengujian aplikasi:

## 1. Docker Container Berjalan

Berikut merupakan hasil pengujian bahwa seluruh container berhasil dijalankan menggunakan Docker Compose.

![Docker PS](screenshot/docker-ps.png)

---

## 2. Web Application

Berikut tampilan aplikasi web yang digunakan untuk menambahkan data mahasiswa dan upload file.

![Web Application](screenshot/app.png)

---

## 3. Database MySQL

Berikut hasil pengujian database MySQL yang menunjukkan bahwa data mahasiswa berhasil tersimpan.

![MySQL Database](screenshot/mysql.png)

---

## 4. MinIO Object Storage

Berikut hasil pengujian MinIO Object Storage yang menunjukkan bahwa file upload berhasil tersimpan pada bucket `uploads`.

![MinIO Storage](screenshot/minio.png)

---

## 5. Persistensi Data Docker Volume

Berikut hasil pengujian bahwa data tetap tersimpan meskipun container dihentikan dan dijalankan kembali menggunakan Docker Compose.

![Persistence Test](screenshot/persistence.png)
