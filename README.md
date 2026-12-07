# TASKFLOW — Görev ve Proje Yönetim Sistemi API

Node.js ve Express.js kullanılarak geliştirilmiş, REST API mimarisine sahip Görev ve Proje Yönetim Sistemi backend uygulamasıdır.

---

## Gereksinimler

Projeyi çalıştırmak için bilgisayarınızda aşağıdakilerin kurulu olması gerekir:

- **Node.js** (v18 veya üzeri önerilir)
- **npm** (Node.js ile birlikte gelir)
- **Postman** (endpoint testleri için)

Kurulumu doğrulamak için terminalde şu komutları çalıştırabilirsiniz:

```bash
node -v
npm -v
```

---

## Kurulum Adımları

1. **Projeyi bilgisayarınıza indirin (klonlayın):**

```bash
git clone https://github.com/dilaydeveci00/taskflow-api.git
cd taskflow-api
```

2. **Bağımlılıkları yükleyin:**

```bash
npm install
```

---

## Sunucuyu Çalıştırma

- **Standart çalıştırma:**

```bash
npm start
```

- **Geliştirme modu (dosya değişikliklerinde otomatik yeniden başlatma):**

```bash
npm run dev
```

Sunucu varsayılan olarak **`http://localhost:3000`** adresinde çalışmaya başlar. Farklı bir port kullanmak isterseniz `PORT` ortam değişkenini tanımlayabilirsiniz.

Sunucunun çalıştığını doğrulamak için tarayıcıda veya Postman'de `GET http://localhost:3000/` adresine istek gönderebilirsiniz.

---

## Temel Endpoint Listesi

| İşlem | Metot | Endpoint | Başarılı Yanıt |
|---|---|---|---|
| Görev Ekleme | `POST` | `/tasks` | `201 Created` |
| Görev Listeleme | `GET` | `/tasks` | `200 OK` |
| Görev Detayı | `GET` | `/tasks/:id` | `200 OK` / `404 Not Found` |
| Görev Güncelleme | `PUT` | `/tasks/:id` | `200 OK` / `404 Not Found` |
| Görev Silme | `DELETE` | `/tasks/:id` | `200 OK` / `404 Not Found` |

### Örnek Görev JSON Yapısı

```json
{
  "title": "REST API tasarımını tamamla",
  "description": "TaskFlow için görev CRUD endpoint'lerini oluştur",
  "project": "TaskFlow Backend",
  "status": "pending",
  "priority": "high",
  "assignee": "Dilay"
}
```

---

## Logger Middleware

API'ye gelen tüm istekler (`zaman damgası`, `HTTP metodu`, `endpoint`) [src/middlewares/logger.js](src/middlewares/logger.js) tarafından hem terminale yazdırılır hem de `logs/requests.log` dosyasına kaydedilir.

Örnek kayıt:

```text
[2026-12-07T17:08:51.087Z] POST /tasks
```

---

## Klasör Yapısı

```text
.
├── data/
│   └── tasks.json              # Görev verilerinin saklandığı JSON dosyası
├── docs/
│   ├── proje-tanitim.md        # Proje Tanıtım Dokümanı
│   └── screenshots/            # Postman CRUD test ekran görüntüleri
├── logs/
│   └── requests.log            # Logger middleware istek kayıtları
├── src/
│   ├── controllers/
│   │   └── taskController.js   # CRUD iş mantığı
│   ├── middlewares/
│   │   └── logger.js           # Temel Logger middleware
│   ├── routes/
│   │   └── taskRoutes.js       # /tasks yönlendirme tanımları
│   ├── utils/
│   │   └── fileHelper.js       # tasks.json okuma/yazma yardımcıları
│   └── app.js                  # Express uygulama yapılandırması
├── server.js                   # Sunucu giriş noktası
├── package.json                # Bağımlılıklar ve script'ler
└── README.md                   # Kurulum ve çalıştırma notu
```

---

## Proje Dokümanları ve Test Kanıtları

- **Proje Tanıtım Dokümanı:** [docs/proje-tanitim.md](docs/proje-tanitim.md)
- **Postman Test Ekran Görüntüleri:**
  - [01 — Görev Ekleme (POST /tasks)](docs/screenshots/01-post-task.png)
  - [02 — Görev Listeleme (GET /tasks)](docs/screenshots/02-get-tasks.png)
  - [03 — Görev Detayı (GET /tasks/:id)](docs/screenshots/03-get-task-detail.png)
  - [04 — Görev Güncelleme (PUT /tasks/:id)](docs/screenshots/04-put-task.png)
  - [05 — Görev Silme (DELETE /tasks/:id)](docs/screenshots/05-delete-task.png)
