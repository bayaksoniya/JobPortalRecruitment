# CareerConnect

CareerConnect is an online job portal and recruitment management system. The frontend uses React, Vite, and Tailwind CSS. The backend uses Node.js, Express, PostgreSQL, and JWT authentication in an HTTP-only cookie.

## Sprint 5 additions

- Added a profile page at `/profile` for updating account details, uploading a profile picture, and deleting the signed-in account. Existing page styling and landing-page layout are retained.
- Job seeker and employer registrations require a JPG, PNG, or WEBP profile picture. Admin registrations may omit it. Uploads are limited to 5 MB and checked against their image signature.
- Profile images are stored under `Backend/uploads/profile-pictures` and served from `/uploads/profile-pictures/...`.
- Postman requests for account profile update, picture upload, and account deletion are in `Backend/postman/CareerConnect.postman_collection.json` under **Profile**. Choose a local image file for the `profilePicture` form-data fields and sign in first for protected requests.

### Profile API

| Method | Route | Access | Purpose |
|---|---|---|---|
| `PUT` | `/api/profile` | Signed-in user | Update name, email, and phone |
| `PUT` | `/api/profile/picture` | Signed-in user | Upload or replace profile picture (`multipart/form-data`, field `profilePicture`) |
| `DELETE` | `/api/profile` | Signed-in user | Delete own account |

Registration uses `multipart/form-data` when a picture is attached. The `profilePicture` field is required for job seekers and employers and optional for admins.

## Project structure

```text
Backend/
  server.js
  src/
    config/       db.js, initDb.js, seedAdmin.js
    controllers/  authController.js, profileController.js, jobsControllers.js,
                  applicationsControllers.js, categoriesControllers.js, adminControllers.js
    data/         jobsData.js
    middleware/   authMiddleware.js, profileUpload.js, errorHandler.js, logger.js, notFound.js
    models/       userModel.js, companyModel.js, categoryModel.js,
                  jobModel.js, applicationModel.js
    routes/       authRoutes.js, profileRoutes.js, jobsRoutes.js, applicationsRoutes.js,
                  categoriesRoutes.js, adminRoutes.js
    scripts/      resetUsers.js, showUsers.js
    utils/        AppError.js, token.js, validator.js
Frontend/
  src/
    api/          client.js, auth.js, profile.js, jobs.js, applications.js, admin.js, categories.js
    components/   auth/, jobs/, landing/, layout/, ui/
    context/      AuthContext.js, AuthProvider.jsx
    hooks/        useAuth.js, useDebounce.js
    pages/        Home, Jobs, JobDetails, Login, Register, Dashboard,
                  MyApplications, EmployerJobs, EmployerApplications,
                  AdminJobs, AdminUsers, AdminCategories, Profile, Terms, Forbidden, NotFound
    routes/       GuestRoute.jsx, ProtectedRoute.jsx, RoleRoute.jsx
    utils/        roleHome.js, validators.js
```

## Run locally

1. Start PostgreSQL and configure the backend environment file in `Backend/`. The backend needs database connection settings (`DB_NAME`, `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`), `JWT_SECRET`, and `CLIENT_URL`. Optional admin seeding uses `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
2. In a terminal, start the backend:

   ```powershell
   cd Backend
   npm install
   npm run dev
   ```

3. In a second terminal, start the frontend:

   ```powershell
   cd Frontend
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite. The Vite development server proxies `/api` requests to the backend on port 8000 by default. Set `API_PROXY_TARGET` in the frontend environment if the backend uses another address. `VITE_API_URL` can override the frontend API base path.

The backend health endpoint is `GET /api/health`.

## Main routes and roles

| Route | Access | Purpose |
|---|---|---|
| `/`, `/jobs`, `/jobs/:id` | Public | Browse and search jobs; job seekers can apply when logged in |
| `/login`, `/register` | Guests | Sign in or create a job seeker/employer account |
| `/dashboard` | Any signed-in role | Account information and role-specific links |
| `/profile` | Any signed-in role | Update account information, profile picture, or delete own account |
| `/applications/mine` | `job_seeker` | View submitted applications |
| `/employer/jobs` | `employer` | Create, list, edit, and delete the employer's jobs |
| `/employer/applications` | `employer` | Review applications for the employer's own jobs |
| `/admin/jobs` | `admin` | View, edit, and delete any listing |
| `/admin/users` | `admin` | List, flag/unflag, and delete users |
| `/admin/categories` | `admin` | Create, edit, and delete job categories |
| `/forbidden` | Public | Permission-denied page |

The backend enforces permissions independently of the frontend. Employers can create jobs and edit or delete only their own listings; admins can edit or delete any job. Application submission and personal application history are restricted to job seekers. Employer application review and admin user/category management have their own role restrictions.

## Quality checks

Run from `Frontend/`:

```powershell
npm run lint
npm run build
```

Run backend syntax checks from `Backend/`:

```powershell
Get-ChildItem src -Recurse -Filter *.js | ForEach-Object { node --check $_.FullName }
```
