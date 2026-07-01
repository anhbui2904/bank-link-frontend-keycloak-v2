# Bank Link Frontend

Luồng liên kết tài khoản ngân hàng E-Wallet — **TypeScript + Keycloak (OAuth2 PKCE)**.

## Chạy dự án

```bash
cp .env.example .env
npm install
npm run dev
```

## Keycloak

Cần Keycloak trước khi vào app. Xem hướng dẫn chi tiết: [docs/keycloak-setup.md](docs/keycloak-setup.md)

```bash
docker compose up -d
```

## Build

```bash
npm run build
```

## Demo

- Đăng nhập Keycloak: user/password do bạn tạo trong realm `ewallet`
- OTP mock sau khi đăng nhập: **123456**
