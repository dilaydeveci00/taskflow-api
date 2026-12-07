# TASKFLOW — Proje Tanıtım Dokümanı

## 1. Projenin Amacı

**TaskFlow**, Node.js ile Backend Programlama eğitimi kapsamında geliştirilmiş bir **Görev ve Proje Yönetim Sistemi REST API** projesidir. Projenin amacı; Node.js çalışma ortamı, Express.js ile sunucu geliştirme, modüler routing yapıları, middleware kullanımı, temel CRUD operasyonları ve JSON tabanlı veri yönetimi yetkinliklerini gerçekçi bir yazılım şirketi senaryosu üzerinde uygulamaktır.

---

## 2. Proje Senaryosu

Bir yazılım şirketi; ekip içerisindeki görevleri, bu görevlerin bağlı olduğu projeleri ve çalışan sorumluluklarını tek bir merkezi sistem üzerinden takip etmek istemektedir. Geliştirilen API, bu ihtiyacı karşılamak üzere aşağıdaki temel işlevleri sunar:

- Yeni görevlerin oluşturulması ve ilgili projeye bağlanması
- Görevlerin ekip üyelerine (`assignee`) atanması
- Görev durumlarının (`pending`, `in-progress`, `completed`) takip edilmesi ve güncellenmesi
- Görev öncelik seviyelerinin (`low`, `medium`, `high`) yönetilmesi
- Tüm API trafiğinin takip edilebilir olması için gelen isteklerin kayıt altına alınması

---

## 3. Sistem Mimarisi ve Kullanılan Teknolojiler

- **Çalışma Ortamı:** Node.js
- **Web Çatısı:** Express.js
- **Veri Saklama:** Node.js yerleşik `fs` modülü ile kalıcı JSON dosyası (`data/tasks.json`)
- **Loglama:** Özel yazılmış temel Logger middleware (`console` + `logs/requests.log`)

Proje, sorumlulukların ayrılması ilkesine uygun olarak modüler bir yapıda tasarlanmıştır:

- `server.js`: Uygulamayı belirtilen port üzerinde ayağa kaldırır.
- `src/app.js`: Express uygulamasını, JSON gövde ayrıştırıcısını (`express.json()`), Logger middleware'ini ve yönlendirmeleri yapılandırır.
- `src/routes/taskRoutes.js`: `/tasks` altındaki 5 CRUD endpoint'inin HTTP metotlarını ilgili controller fonksiyonlarına yönlendirir.
- `src/controllers/taskController.js`: Görev ekleme, listeleme, detay görüntüleme, güncelleme ve silme iş mantığını yürütür.
- `src/middlewares/logger.js`: Gelen her isteğin zaman damgası, HTTP metodu ve endpoint bilgisini hem konsola hem de `logs/requests.log` dosyasına kaydeder.
- `src/utils/fileHelper.js`: `data/tasks.json` dosyasına güvenli okuma ve yazma işlemlerini gerçekleştirir.

---

## 4. Veri Modeli

Sistemde her görev, `data/tasks.json` dosyasında aşağıdaki JSON yapısıyla saklanır:

| Alan | Veri Tipi | Açıklama |
|---|---|---|
| `id` | `number` | Sistem tarafından otomatik üretilen tekil görev kimliği |
| `title` | `string` | Görev başlığı |
| `description` | `string` | Görevin ayrıntılı açıklaması |
| `project` | `string` | Görevin ait olduğu proje adı |
| `status` | `string` | Görev durumu (varsayılan: `"pending"`) |
| `priority` | `string` | Öncelik seviyesi (varsayılan: `"medium"`) |
| `assignee` | `string` | Görevin atandığı çalışan |
| `createdAt` | `string` | Görevin oluşturulma zaman damgası (ISO 8601) |

---

## 5. Temel API Endpoint'leri (CRUD)

| # | İşlem | HTTP Metodu | Endpoint | Açıklama | Yanıt Kodu |
|---|---|---|---|---|---|
| 1 | Görev Ekleme | `POST` | `/tasks` | Yeni bir görev kaydı oluşturur | `201 Created` |
| 2 | Görev Listeleme | `GET` | `/tasks` | Kayıtlı tüm görevleri ve toplam sayısını döndürür | `200 OK` |
| 3 | Görev Detayı | `GET` | `/tasks/:id` | Belirtilen ID'ye sahip görevin bilgilerini getirir | `200 OK` / `404 Not Found` |
| 4 | Görev Güncelleme | `PUT` | `/tasks/:id` | Belirtilen ID'ye sahip görevin alanlarını günceller | `200 OK` / `404 Not Found` |
| 5 | Görev Silme | `DELETE` | `/tasks/:id` | Belirtilen ID'ye sahip görevi sistemden siler | `200 OK` / `404 Not Found` |

---

## 6. Test ve Doğrulama Özeti

Geliştirilen 5 temel CRUD endpoint'i (`POST /tasks`, `GET /tasks`, `GET /tasks/:id`, `PUT /tasks/:id`, `DELETE /tasks/:id`) Postman üzerinden test edilerek doğru yanıt kodları (`201 Created`, `200 OK`) ile çalıştığı doğrulanmıştır. Yapılan isteklerin `logs/requests.log` dosyasına ve görev verilerinin `data/tasks.json` dosyasına kalıcı olarak işlendiği teyit edilmiştir. Test kanıtları `docs/screenshots/` klasöründe yer almaktadır.
