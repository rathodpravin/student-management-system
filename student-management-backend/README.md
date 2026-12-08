# Student Management - Backend (Spring Boot + JPA/Hibernate + MySQL)

## Tech stack
Java 17 | Spring Boot 3.2 | Spring Web | Spring Data JPA (Hibernate) | Bean Validation | MySQL 8 | Maven

## Project structure (layered architecture used in industry)
```
controller/   -> REST endpoints (HTTP only, no business logic)
service/      -> business logic + transactions (interface + impl)
repository/   -> Spring Data JPA (DB access)
entity/       -> JPA entities (DB tables)
dto/          -> request/response objects (never expose entities)
exception/    -> custom exceptions + @RestControllerAdvice global handler
config/       -> CORS and other configuration
```

## Prerequisites
- JDK 17+
- Maven 3.8+ (or use your IDE: IntelliJ / STS / Eclipse)
- MySQL 8 running on localhost:3306

## Run
1. Open `src/main/resources/application.properties` and set your MySQL `username` / `password`.
2. The database `student_db` is auto-created (`createDatabaseIfNotExist=true`) and the table by Hibernate.
3. Start:
   ```
   mvn spring-boot:run
   ```
   API base URL: http://localhost:8080/api/v1/students
4. (Optional) load sample data: run `database/schema.sql` in MySQL Workbench.

## REST API
| Method | URL | Description | Success |
|--------|-----|-------------|---------|
| POST   | /api/v1/students | Create student | 201 |
| GET    | /api/v1/students?search=&page=0&size=10&sortBy=id&direction=desc | List/search/paginate | 200 |
| GET    | /api/v1/students/{id} | Get one | 200 |
| PUT    | /api/v1/students/{id} | Update | 200 |
| DELETE | /api/v1/students/{id} | Delete | 204 |

Errors: 400 (validation, with `fieldErrors`), 404 (not found), 409 (duplicate email), 500.

## Postman testing
1. Postman -> Import -> `postman/Student-Management.postman_collection.json`
2. Run requests in order 1 to 9, or use the Collection Runner (each request has automated tests).
   Request 1 saves the new id into `{{studentId}}` automatically.

## Sample JSON
```json
{
  "firstName": "Rahul", "lastName": "Sharma", "email": "rahul.sharma@example.com",
  "phone": "9876543210", "dateOfBirth": "2002-05-14",
  "course": "B.Tech", "department": "Computer Science", "address": "Hyderabad"
}
```

## Practice ideas
Add Spring Security + JWT, Flyway migrations, Swagger (springdoc-openapi), unit tests (Mockito), Dockerfile, profiles (dev/prod).
