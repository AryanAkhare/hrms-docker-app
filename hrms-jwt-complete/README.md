
# HRMS JWT Project

## Run Steps

1. Open in STS/Eclipse

2. Run Maven Update

3. Run:
HrmsJwtApplication.java

4. Login API:
POST http://localhost:8080/api/auth/login

{
 "username":"admin",
 "password":"admin123"
}

5. Employee API:
GET http://localhost:8080/api/employees

The app now uses an in-memory H2 database, so no local MySQL setup is required.

## Postman / cURL Test Files

- [`POSTMAN_CURL.md`](./POSTMAN_CURL.md)
- [`hrms-jwt.postman_collection.json`](./hrms-jwt.postman_collection.json)
- [`hrms-local.postman_environment.json`](./hrms-local.postman_environment.json)
