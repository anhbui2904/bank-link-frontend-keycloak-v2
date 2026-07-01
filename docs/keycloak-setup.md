# Cấu hình Keycloak cho Bank Link Frontend

Frontend dùng **OAuth 2.0 Authorization Code Flow + PKCE** qua thư viện `keycloak-js`.

## 1. Chạy Keycloak (Docker)

```bash
docker compose up -d
```

Truy cập Admin Console: http://localhost:8080  
- Username: `admin`  
- Password: `admin`

## 2. Tạo Realm

1. Vào **Manage realms** → **Create realm**
2. Realm name: `ewallet`

## 3. Tạo Client (Public + PKCE)

1. Vào **Clients** → **Create client**
2. **Client type:** OpenID Connect  
3. **Client ID:** `bank-link-frontend`
4. **Client authentication:** OFF (public client)
5. **Standard flow:** ON  
6. **Valid redirect URIs:** `http://localhost:5173/*`  
7. **Web origins:** `http://localhost:5173`  
8. Tab **Advanced** → **Proof Key for Code Exchange Code Challenge Method:** `S256`

## 4. Tạo user test

1. **Users** → **Create new user**
2. Username: `demo` → Save
3. Tab **Credentials** → Set password (ví dụ `demo123`) → Temporary: OFF

## 5. Cấu hình Frontend

Copy file env:

```bash
cp .env.example .env
```

Nội dung mặc định:

```env
VITE_KEYCLOAK_URL=http://localhost:8080
VITE_KEYCLOAK_REALM=ewallet
VITE_KEYCLOAK_CLIENT_ID=bank-link-frontend
```

## 6. Chạy app

```bash
npm install
npm run dev
```

Mở http://localhost:5173 — app sẽ redirect sang Keycloak để đăng nhập.

## Luồng OAuth2 + PKCE (tóm tắt)

1. Frontend sinh `code_verifier` và `code_challenge` (S256)
2. Redirect user tới Keycloak `/auth` với `code_challenge`
3. User đăng nhập → Keycloak trả `authorization_code` về redirect URI
4. Frontend đổi code lấy `access_token` (kèm `code_verifier`) — **PKCE**
5. Token dùng cho phiên đăng nhập; tự refresh khi hết hạn

## Demo OTP (sau khi đăng nhập)

Mã OTP mock: **123456**
