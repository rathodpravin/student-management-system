# Student Management - Frontend (Angular 17 + HTML + CSS + TypeScript)

## Prerequisites
- Node.js 18.13+ or 20 LTS (https://nodejs.org)
- Backend running at http://localhost:8080 (see the backend zip)

## Run
```
npm install
npm start          # opens http://localhost:4200
```
(`npm start` runs `ng serve --open`. You can also install the CLI globally: `npm i -g @angular/cli`.)

## Features
- List students with server-side pagination, page-size selector and debounced search
- Add / Edit student with reactive-form validation + server validation errors (400/409 shown)
- Delete with confirmation
- Standalone components, typed models, service layer, environment config

## Structure
```
src/app/
  models/student.model.ts          interfaces (Student, Page<T>)
  services/student.service.ts      HttpClient calls to Spring Boot API
  components/student-list/         list + search + pagination (ts/html/css)
  components/student-form/         add/edit form (ts/html/css)
  app.routes.ts, app.config.ts     routing + providers
src/environments/environment.ts    API base URL (change here if backend port changes)
```

## Backend URL
Edit `src/environments/environment.ts` -> `apiUrl`.
The backend already allows CORS from http://localhost:4200.

## Practice ideas
Route guards, HTTP interceptor (JWT), toast service, unit tests (Jasmine/Karma), Angular Material, environment.prod.ts.
