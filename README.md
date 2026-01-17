# Hono Backend with Cloudflare D1

Dự án này là một backend serverless sử dụng **Hono framework** chạy trên **Cloudflare Workers**, kết hợp với **Cloudflare D1** (SQLite database).

## 📋 Yêu cầu

Trước khi bắt đầu, hãy đảm bảo bạn đã cài đặt:

- [Node.js](https://nodejs.org/) (v16 trở lên)
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (để quản lý Cloudflare Workers)
  ```bash
  npm install -g wrangler
  ```

## 🚀 Cài đặt

1.  **Clone dự án:**

    ```bash
    git clone <your-repo-url>
    cd hono-backend
    ```

2.  **Cài đặt dependencies:**
    ```bash
    npm install
    # hoặc
    pnpm install
    ```

## 🗄️ Thiết lập Database (Cloudflare D1)

Dự án sử dụng D1 làm cơ sở dữ liệu. Bạn cần tạo database và chạy migration trước khi chạy app.

### 1. Đăng nhập Cloudflare (nếu chưa)

```bash
wrangler login
```

### 2. Tạo D1 Database

Chạy lệnh sau để tạo một database mới trên Cloudflare:

```bash
wrangler d1 create hono-app-db
```

Sau khi chạy xong, terminal sẽ trả về một cấu hình giống như sau:

```json
{
  "binding": "DB",
  "database_name": "hono-app-db",
  "database_id": "xxxx-xxxx-xxxx-xxxx"
}
```

### 3. Cập nhật `wrangler.jsonc`

Mở file `wrangler.jsonc` và cập nhật phần `d1_databases` với `database_id` bạn vừa nhận được ở bước trên. Đảm bảo giữ nguyên `binding` là `hono_app_db` để code hoạt động đúng.

```jsonc
"d1_databases": [
  {
    "binding": "hono_app_db", // GIỮ NGUYÊN TÊN NÀY
    "database_name": "hono-app-db",
    "database_id": "<PASTE_YOUR_DATABASE_ID_HERE>"
  }
],
```

### 4. Chạy Migration (Khởi tạo bảng)

**Chạy cho môi trường Local (Dev):**
Lệnh này sẽ tạo bảng trong database local (trong file `.wrangler/`):

```bash
wrangler d1 execute hono-app-db --local --file=./migrations/init.sql
```

**Chạy cho môi trường Production (khi deploy):**

```bash
wrangler d1 execute hono-app-db --remote --file=./migrations/init.sql
```

## 🏃‍♂️ Chạy ứng dụng

Khởi động development server:

```bash
npm run dev
# hoặc
pnpm dev
```

Server sẽ chạy tại `http://localhost:8787`.

## 📡 API Endpoints

- **GET /**: Kiểm tra server.
- **GET /posts**: Lấy danh sách bài viết.
- **POST /posts**: Tạo bài viết mới.
  - Body JSON: `{ "title": "Tiêu đề", "content": "Nội dung" }`

## 📂 Cấu trúc dự án

- `src/index.ts`: Entry point của ứng dụng.
- `src/controllers`: Xử lý logic request/response.
- `src/services`: Xử lý logic nghiệp vụ và gọi Model.
- `src/models`: Tương tác trực tiếp với D1 Database.
- `src/routes`: Định nghĩa các đường dẫn API.
- `migrations/init.sql`: Script SQL khởi tạo database.
