# HRMS JWT API Test Doc

Use this with the included Postman collection JSON, or copy the curl commands directly into a terminal.

## Base URL

`http://localhost:8080`

## 1) Login

### cURL

```bash
curl -X POST "http://localhost:8080/api/auth/login" \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

### Expected response

Plain text JWT token, not JSON.

## 2) Get all employees

### cURL

```bash
curl -X GET "http://localhost:8080/api/employees" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

## 3) Create employee

### cURL

```bash
curl -X POST "http://localhost:8080/api/employees" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "name": "Alice Johnson",
    "department": "Finance",
    "email": "alice.johnson@example.com"
  }'
```

## Postman import

1. Import [`hrms-jwt.postman_collection.json`](./hrms-jwt.postman_collection.json)
2. Import [`hrms-local.postman_environment.json`](./hrms-local.postman_environment.json)
3. Select the `HRMS Local` environment
4. Run `Auth / Login` first
5. Copy the token from the login response into the `token` environment variable, or use the collection variables/scripts as a starting point

## Notes

- The app currently allows `/api/employees` without auth in `SecurityConfig`, but the collection includes the `Authorization` header so you can test the JWT flow anyway.
- Seeded employees are `John Doe` and `Jane Smith`.
