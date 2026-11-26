# MediCare – Healthcare Management Platform

A full-stack healthcare management platform built using the MERN stack, designed to simplify healthcare services through doctor discovery, appointment scheduling, service bookings, online payments, and dedicated dashboards for patients, doctors, and administrators.

---

## 1. What is MediCare?

**MediCare** is a full-stack healthcare management application developed to provide a centralized platform for managing healthcare services and appointments.

The application combines a React-based frontend with an Express.js backend and MongoDB database. It integrates Clerk for authentication, Stripe for online payment processing, and Cloudinary for media management.

### What the application does

1. **Doctor Discovery:** Allows users to explore available doctors and view their profiles.
2. **Appointment Management:** Enables patients to book and manage doctor appointments.
3. **Healthcare Services:** Provides access to healthcare services and service-related information.
4. **Service Booking:** Allows users to book healthcare services through the platform.
5. **Online Payments:** Integrates Stripe to handle appointment and service booking payments.
6. **Doctor Dashboard:** Provides doctors with a dedicated interface to manage their profiles and appointments.
7. **Admin Dashboard:** Allows administrators to manage doctors, appointments, and healthcare services.
8. **Authentication:** Uses Clerk for secure user authentication and access management.

## 2. Key Features

- **Doctor Discovery:** Browse doctors and explore their profiles and specializations.
- **Appointment Booking:** Book appointments with available doctors.
- **Service Management:** Explore and manage healthcare services.
- **Service Appointments:** Book and manage healthcare service appointments.
- **Online Payment Integration:** Process payments using Stripe.
- **Patient Authentication:** Secure authentication using Clerk.
- **Doctor Dashboard:** Dedicated dashboard for doctor-related operations.
- **Admin Dashboard:** Manage doctors, healthcare services, and appointments.
- **Profile Management:** Update and manage doctor profile information.
- **Image Management:** Cloudinary integration for image storage and management.
- **REST API Integration:** Connect frontend applications with backend services.
- **Responsive Interface:** User-friendly interfaces for different application modules.

## 3. Technology Stack

### Frontend

- React.js 19
- JavaScript (ES Modules)
- Vite
- Tailwind CSS 4
- React Router DOM 7
- Axios
- Clerk React
- Lucide React
- React Icons
- React Hot Toast
- React Toastify

### Backend

- Node.js
- Express.js 5
- MongoDB
- Mongoose
- Clerk Express SDK
- JSON Web Token (JWT)
- Multer
- Cloudinary SDK
- Stripe SDK
- CORS
- dotenv
- Validator

### Authentication & Security

- Clerk Authentication
- JWT
- Environment Variables
- CORS Configuration

### Payment Integration

- Stripe

### Cloud Storage

- Cloudinary

### Development Tools

- Visual Studio Code
- Git
- GitHub
- npm
- Postman / Thunder Client

## 4. Project Structure

The project follows a modular architecture with separate frontend, backend, and admin applications.

```text
MediCare/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── doctor/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── VerifyPaymentPage.jsx
│   ├── VerifyServicePaymentPage.jsx
│   ├── .gitignore
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── appointmentController.js
│   │   ├── doctorController.js
│   │   ├── serviceAppointmentController.js
│   │   └── serviceController.js
│   │
│   ├── middlewares/
│   │   ├── doctorAuth.js
│   │   └── multer.js
│   │
│   ├── models/
│   │   ├── Appointment.js
│   │   ├── Doctor.js
│   │   ├── Service.js
│   │   └── serviceAppointment.js
│   │
│   ├── routes/
│   │   ├── appointmentRouter.js
│   │   ├── doctorRouter.js
│   │   ├── serviceAppointmentRouter.js
│   │   └── serviceRouter.js
│   │
│   ├── utils/
│   │   └── cloudinary.js
│   │
│   ├── server.js
│   ├── .gitignore
│   └── package.json
│
├── admin/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── .gitignore
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## 5. Requirements

Before installing the project, make sure you have:

- Node.js installed.
- npm installed.
- Git installed.
- MongoDB database connection.
- Clerk account and API credentials.
- Stripe account and secret API key.
- Cloudinary account and API credentials.
- Internet connection for installing dependencies and accessing external services.

## 6. Clone the Repository

Clone the GitHub repository:

```bash
git clone https://github.com/shubhamjadhav-94/MediCare.git
```

Navigate into the project directory:

```bash
cd MediCare
```

## 7. Install Dependencies

MediCare contains three separate applications. Install dependencies for each application.

### Frontend Installation

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

### Backend Installation

Open another terminal from the project root:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

### Admin Panel Installation

Open another terminal from the project root:

```bash
cd admin
```

Install dependencies:

```bash
npm install
```

## 8. Environment Configuration

MediCare uses environment variables to configure authentication, database connectivity, payment processing, cloud storage, and API communication.

Create separate `.env` files inside the frontend, backend, and admin directories.

### Backend Configuration

Create a `.env` file inside the `backend` directory.

Add the following configuration:

```env
PORT=4000

MONGODB_URL=your_mongodb_connection_string

FRONTEND_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174

CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

JWT_SECRET=your_jwt_secret

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

STRIPE_SECRET_KEY=your_stripe_secret_key
```

Replace all placeholder values with your actual credentials.

**Note:** The MongoDB environment variable name must match the variable referenced in `backend/config/db.js`. The configuration above uses `MONGODB_URL`.

### Frontend Configuration

Create a `.env` file inside the `frontend` directory.

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

VITE_API_BASE_URL=http://localhost:4000
```

### Admin Configuration

Create a `.env` file inside the `admin` directory.

```env
VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key

VITE_API_BASE_URL=http://localhost:4000
```

**Important:**

- Never upload actual `.env` files to GitHub.
- Keep backend secret keys private.
- Only use publishable keys in frontend applications.
- Never expose Stripe secret keys, Clerk secret keys, JWT secrets, or Cloudinary API secrets in frontend code.
- Configure production environment variables separately during deployment.

## 9. Run the Application

MediCare consists of three separate applications that run independently during development.

### Start the Backend

Open a terminal:

```bash
cd backend
npm start
```

The backend server runs at:

```text
http://localhost:4000
```

The root API endpoint can be accessed at:

```text
http://localhost:4000/
```

### Start the Frontend

Open another terminal:

```bash
cd frontend
npm run dev
```

Vite normally starts the frontend at:

```text
http://localhost:5173
```

### Start the Admin Panel

Open another terminal:

```bash
cd admin
npm run dev
```

The admin application normally runs at:

```text
http://localhost:5174
```

If Vite selects a different available port, use the URL displayed in the terminal.

Once all three applications are running, open the frontend URL in your browser to access MediCare.

## 10. Authentication & Security

MediCare integrates Clerk for authentication and access management.

### Clerk Integration

Clerk is used to provide authentication functionality across the frontend and admin applications.

The backend integrates Clerk Express middleware to support authentication-related backend operations.

### Authentication Components

- Clerk React SDK for frontend authentication.
- Clerk Express SDK for backend middleware.
- JWT for token-based authentication functionality.
- Dedicated doctor authentication middleware.

Authentication credentials are configured through environment variables.

## 11. Backend Architecture

The backend is developed using Node.js and Express.js.

It follows a modular architecture that separates application logic into controllers, routes, models, middleware, configuration, and utility modules.

### Backend Responsibilities

- Handling API requests from frontend applications.
- Managing doctor-related operations.
- Managing appointment bookings.
- Managing healthcare services.
- Processing service appointment operations.
- Connecting with MongoDB through Mongoose.
- Integrating authentication middleware.
- Handling image uploads.
- Managing Cloudinary integration.
- Processing Stripe payment-related operations.
- Configuring CORS and application middleware.

### Controllers

Business logic is organized into separate controllers:

```text
backend/controllers/
```

Available controllers:

- `doctorController.js`
- `appointmentController.js`
- `serviceController.js`
- `serviceAppointmentController.js`

### Routes

API endpoints are organized into separate route modules:

```text
backend/routes/
```

Available route modules:

- `doctorRouter.js`
- `appointmentRouter.js`
- `serviceRouter.js`
- `serviceAppointmentRouter.js`

### Database Connection

The database connection is configured in:

```text
backend/config/db.js
```

## 12. Frontend Architecture

The frontend is developed using React.js and Vite.

It provides the main user-facing healthcare platform.

### Frontend Responsibilities

- Displaying the healthcare platform interface.
- Displaying available doctors and their information.
- Managing doctor appointment booking.
- Displaying healthcare services.
- Handling service booking functionality.
- Managing user profiles.
- Integrating Clerk authentication.
- Communicating with backend APIs through Axios.
- Handling payment verification pages.

### Main Frontend Directories

- `components/` – Reusable UI components.
- `pages/` – Application pages and route-level views.
- `doctor/` – Doctor dashboard and related functionality.
- `assets/` – Images, icons, and other static assets.

The frontend communicates with the backend using the `VITE_API_BASE_URL` environment variable.

## 13. Admin Panel Architecture

The admin panel is a separate React application developed using Vite.

It provides an interface for managing the healthcare platform.

### Admin Panel Responsibilities

- Managing doctors.
- Adding doctors and healthcare-related information.
- Managing doctor appointments.
- Viewing dashboard information.
- Managing healthcare services.
- Managing service appointments.
- Communicating with backend APIs.

### Main Admin Directories

- `components/` – Admin interface components.
- `pages/` – Admin application pages.
- `assets/` – Static assets and styling resources.

The admin panel communicates with the backend through the configured `VITE_API_BASE_URL`.

## 14. Database Configuration

MediCare uses MongoDB as its database and Mongoose as its Object Data Modeling (ODM) library.

The database connection is configured in:

```text
backend/config/db.js
```

### Database Models

The application contains the following main models:

| Model | Description |
|---|---|
| `Doctor.js` | Stores doctor-related information |
| `Appointment.js` | Manages doctor appointment records |
| `Service.js` | Stores healthcare service information |
| `serviceAppointment.js` | Manages healthcare service bookings |

MongoDB connection details are provided through the backend environment configuration.

## 15. Available Scripts

### Frontend Scripts

Run these commands from the `frontend` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start the frontend development server |
| `npm run build` | Build the production frontend |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks |

### Backend Scripts

Run these commands from the `backend` directory.

| Command | Description |
|---|---|
| `npm start` | Start the backend server using Nodemon |

### Admin Scripts

Run these commands from the `admin` directory.

| Command | Description |
|---|---|
| `npm run dev` | Start the admin development server |
| `npm run build` | Build the production admin application |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint checks |

## 16. Security Considerations

- Store sensitive credentials in environment variables.
- Never commit actual `.env` files to GitHub.
- Keep Stripe secret keys restricted to the backend.
- Keep Clerk secret keys restricted to the backend.
- Never expose Cloudinary API secrets in frontend applications.
- Configure CORS with trusted application origins.
- Use appropriate authentication and authorization checks for protected backend operations.
- Configure production credentials separately from local development credentials.

## 17. Project Status

**Development:** Full-stack MediCare application completed and uploaded to GitHub.

**Frontend:** Developed using React.js and Vite.

**Backend:** Developed using Node.js, Express.js, and MongoDB.

**Admin Panel:** Developed as a separate React application.

**Integrations:** Clerk Authentication, Stripe Payments, and Cloudinary.

**Deployment:** Pending.

**Repository:** [MediCare – GitHub](https://github.com/shubhamjadhav-94/MediCare)

## 18. Developer

**Shubham Jadhav**

GitHub: [@shubhamjadhav-94](https://github.com/shubhamjadhav-94)

Project: [MediCare](https://github.com/shubhamjadhav-94/MediCare)

---

⭐ If you find this project interesting, feel free to explore the repository and share your feedback!