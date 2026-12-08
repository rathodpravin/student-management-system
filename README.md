# Student Management System

A full-stack CRUD practice project built the way real industry teams structure applications.

| Layer     | Technology                                                          |
|-----------|---------------------------------------------------------------------|
| Frontend  | Angular 17 (standalone components), TypeScript, HTML, CSS            |
| Backend   | Java 17, Spring Boot 3.2, Spring Web, Spring Data JPA, Hibernate     |
| Database  | MySQL 8                                                              |
| API Test  | Postman (collection with automated tests included)                   |

```
┌───────────────┐   HTTP/JSON    ┌────────────────────┐   JPA/Hibernate   ┌─────────┐
│ Angular 17    │ ─────────────► │ Spring Boot REST   │ ────────────────► │ MySQL   │
│ localhost:4200│ ◄───────────── │ localhost:8080     │ ◄──────────────── │ :3306   │
└───────────────┘                └────────────────────┘                   └─────────┘
```

---

## 1. Project Structure

The project is delivered as two independent folders:

```
student-management-backend/
├── pom.xml
├── database/schema.sql                      # optional table + sample data
├── postman/Student-Management.postman_collection.json
└── src/main
    ├── resources/application.properties     # DB config
    └── java/com/example/studentmanagement
        ├── StudentManagementApplication.java
        ├── config/         CorsConfig
        ├── controller/     StudentController      (REST endpoints)
        ├── service/        StudentService + impl/ (business logic, transactions)
        ├── repository/     StudentRepository      (Spring Data JPA)
        ├── entity/         Student                (DB table mapping)
        ├── dto/            StudentRequest / StudentResponse
        └── exception/      GlobalExceptionHandler, custom exceptions, ApiError

student-management-frontend/
├── package.json, angular.json, tsconfig*.json
└── src
    ├── index.html, main.ts, styles.css
    ├── environments/environment.ts          # backend API URL
    └── app
        ├── models/         student.model.ts
        ├── services/       student.service.ts     (HttpClient)
        ├── components/
        │   ├── student-list/   (.ts .html .css)   list, search, pagination, delete
        │   └── student-form/   (.ts .html .css)   add / edit with validation
        ├── app.routes.ts, app.config.ts
        └── app.component.*
```

---

## 2. Prerequisites

| Tool    | Version        | Check with        |
|---------|----------------|-------------------|
| JDK     | 17 or higher   | `java -version`   |
| Maven   | 3.8+ (or use your IDE) | `mvn -v`  |
| MySQL   | 8.x            | `mysql --version` |
| Node.js | 18.13+ or 20 LTS | `node -v`       |
| npm     | 9+             | `npm -v`          |
| Postman | latest         | -                 |

Recommended IDEs: IntelliJ IDEA / Spring Tool Suite (backend), VS Code (frontend).

---

## 3. Setup and Run

### Step 1: Database
Start MySQL. You do not need to create anything manually: the backend creates the database `student_db` and the `students` table on first start.

Optional: run `student-management-backend/database/schema.sql` in MySQL Workbench to load 3 sample students.

### Step 2: Backend
```bash
cd student-management-backend
```
Open `src/main/resources/application.properties` and set your MySQL credentials:
```properties
spring.datasource.username=root
spring.datasource.password=root
```
Start the server:
```bash
mvn spring-boot:run
```
Or run `StudentManagementApplication.java` from your IDE.

Backend is ready at: **http://localhost:8080/api/v1/students**

### Step 3: Frontend
```bash
cd student-management-frontend
npm install
npm start
```
App opens at: **http://localhost:4200**

> Start the backend first, otherwise the list page shows "Could not load students".

---

## 4. REST API

Base URL: `http://localhost:8080/api/v1/students`

| Method | Endpoint | Description | Success code |
|--------|----------|-------------|--------------|
| POST   | `/`      | Create a student | 201 Created |
| GET    | `/`      | List students (search, pagination, sorting) | 200 OK |
| GET    | `/{id}`  | Get one student | 200 OK |
| PUT    | `/{id}`  | Update a student | 200 OK |
| DELETE | `/{id}`  | Delete a student | 204 No Content |

### Query parameters for `GET /`
| Param       | Default | Example            |
|-------------|---------|--------------------|
| `search`    | none    | `search=rahul`     |
| `page`      | 0       | `page=1`           |
| `size`      | 10      | `size=5`           |
| `sortBy`    | id      | `sortBy=firstName` |
| `direction` | desc    | `direction=asc`    |

Example: `GET /api/v1/students?search=tech&page=0&size=5&sortBy=firstName&direction=asc`

### Request body (POST / PUT)
```json
{
  "firstName": "Rahul",
  "lastName": "Sharma",
  "email": "rahul.sharma@example.com",
  "phone": "9876543210",
  "dateOfBirth": "2002-05-14",
  "course": "B.Tech",
  "department": "Computer Science",
  "address": "Hyderabad"
}
```

### Validation rules
| Field       | Rule                         |
|-------------|------------------------------|
| firstName   | required, max 50 chars       |
| lastName    | required, max 50 chars       |
| email       | required, valid format, unique |
| phone       | optional, 10 to 15 digits    |
| dateOfBirth | optional, must be in the past (`yyyy-MM-dd`) |
| course      | required                     |
| address     | optional, max 255 chars      |

### Error responses
| Status | When | Example body |
|--------|------|--------------|
| 400 | Validation failed | `{"status":400,"message":"Validation failed","fieldErrors":{"email":"Email must be valid"}}` |
| 404 | Student id not found | `{"status":404,"message":"Student not found with id 99"}` |
| 409 | Duplicate email | `{"status":409,"message":"Student with email ... already exists"}` |
| 500 | Unexpected error | `{"status":500,"message":"Something went wrong: ..."}` |

---

## 5. Testing with Postman

1. Open Postman, click **Import**, and choose `student-management-backend/postman/Student-Management.postman_collection.json`.
2. The collection uses the variable `{{baseUrl}}` = `http://localhost:8080`.
3. Run the requests in order (1 to 9), or open the **Collection Runner** and run all.

| # | Request | Expected |
|---|---------|----------|
| 1 | Create Student | 201, saves `studentId` automatically |
| 2 | Get All (paginated) | 200 |
| 3 | Search Students | 200 |
| 4 | Get By Id | 200 |
| 5 | Update Student | 200 |
| 6 | Validation Error | 400 |
| 7 | Duplicate Email | 409 |
| 8 | Delete Student | 204 |
| 9 | Get Deleted Student | 404 |

Each request includes test scripts, so the Runner shows pass/fail results.

---

## 6. Features

**Backend**
- Layered architecture (Controller, Service, Repository, Entity, DTO)
- Bean Validation on request DTOs
- Global exception handling with consistent JSON errors
- Pagination, sorting and multi-column search (JPQL)
- Unique email constraint, auto `createdAt` / `updatedAt` timestamps
- `@Transactional` service methods, SLF4J logging
- CORS configured for the Angular dev server

**Frontend**
- Student list with search (debounced), pagination and page-size selector
- Add / Edit form using Reactive Forms with inline validation messages
- Backend validation errors (400 / 409) displayed on the form
- Delete with confirmation and success message
- Typed models, service layer and environment-based API URL

---

## 7. Configuration

| What | Where |
|------|-------|
| MySQL URL, user, password | `backend/src/main/resources/application.properties` |
| Backend port | `server.port` in `application.properties` |
| Hibernate table strategy | `spring.jpa.hibernate.ddl-auto=update` (use `validate` + Flyway in production) |
| Frontend API URL | `frontend/src/environments/environment.ts` |
| Allowed CORS origin | `backend/.../config/CorsConfig.java` |

---

## 8. Troubleshooting

| Problem | Fix |
|---------|-----|
| `Access denied for user 'root'` | Fix username/password in `application.properties` |
| `Communications link failure` | MySQL is not running or port is not 3306 |
| `Port 8080 already in use` | Change `server.port` and update `environment.ts` |
| Angular shows "Could not load students" | Start the backend; check the API URL in `environment.ts` |
| CORS error in browser console | Frontend must run on `http://localhost:4200`, or update `CorsConfig` |
| `Unsupported class file major version` | Use JDK 17 or higher |
| `npm install` fails | Use Node 18.13+ or 20 LTS; delete `node_modules` and retry |

---

## 9. Practice Ideas (next steps)

1. Add Spring Security with JWT login, plus an Angular HTTP interceptor and route guards
2. Add Swagger UI using `springdoc-openapi`
3. Replace `ddl-auto=update` with Flyway migrations
4. Write unit tests (JUnit + Mockito) and API tests (`@WebMvcTest`, `@DataJpaTest`)
5. Add more modules: Courses, Teachers, Attendance (use `@OneToMany` / `@ManyToMany`)
6. Add dev and prod Spring profiles
7. Dockerize: Dockerfile for each app plus `docker-compose.yml` with MySQL
8. Add Angular Material, a toast service, and Jasmine tests
9. Set up a CI pipeline (GitHub Actions) for build and test

---

## 10. Typical Request Flow (for interview explanation)

1. User clicks **Save** in Angular, and `StudentFormComponent` calls `StudentService.create()`.
2. `HttpClient` sends `POST /api/v1/students` with JSON.
3. `StudentController` receives it, and `@Valid` checks the `StudentRequest` DTO.
4. `StudentServiceImpl` checks for a duplicate email and maps the DTO to the `Student` entity.
5. `StudentRepository.save()` lets Hibernate generate and run the SQL `INSERT` on MySQL.
6. The entity is mapped to `StudentResponse` and returned with status `201 Created`.
7. On any exception, `GlobalExceptionHandler` returns a structured JSON error, which Angular shows on the form.
