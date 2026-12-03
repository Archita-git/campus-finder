Campus Finder
A campus-focused Lost & Found web application that helps students
report misplaced belongings, browse reported items, and reconnect lost
items with their owners.

Campus Finder is built as a full-stack MERN application. Students can
create an account, report lost or found belongings, browse items by
category and status, and mark their own listings as resolved.
Highlights
- User authentication with signup, login, JWT-based sessions, and
  protected actions.
- Report lost or found items with item details, category,
  location, contact information, date, and an optional image.
- Browse by category such as Laptop, Phone, Electronics, Wallet,
  Valuables, and Others.
- Filter listings by Lost, Found, or Resolved status.
- Resolve your own listing --- only the user who uploaded an item
  can mark it as resolved.
- Image hosting through Cloudinary.
- Potential match notification --- when a newly reported Lost or
  Found item has a matching name in the opposite status, the backend
  attempts to send an email notification.
- Landing-page welcome message --- the home page welcomes visitors
  to Campus Finder while retaining the existing hero content.
- Interactive category imagery --- category-card images have
  distinct hover interactions intended to create a lifted, floating,
  or 3D pop-out effect rather than a simple in-place zoom.
- Responsive interface with component-specific stylesheets.
The swipe-card browsing concept was discussed as an optional
enhancement. It is not listed as an implemented feature here because
the project source snapshot available for preparing this README still
renders category items as a vertical list. Update this section if the
latest application has since been changed to swipeable cards.

Tech Stack
Frontend
- React 19
- Vite
- React Router
- Framer Motion
- GSAP
- Axios / Fetch API
- Lucide React
- CSS with component-specific stylesheets
Backend
- Node.js
- Express 5
- MongoDB
- Mongoose
- JSON Web Tokens (JWT)
- bcryptjs
- express-validator
- Multer
- Cloudinary
- Nodemailer
- CORS
- Helmet
- Morgan
Project Structure
campus-finder/
├── backend/
│   ├── src/
│   │   ├── config/          # Database, Cloudinary and upload configuration
│   │   ├── controllers/     # Authentication and item-related logic
│   │   ├── middleware/     # Authentication and error handling
│   │   ├── models/          # Mongoose User and Item models
│   │   ├── routes/          # Authentication and item API routes
│   │   ├── utils/           # Email and validation utilities
│   │   └── app.js           # Express application entry point
│   └── package.json
│
├── lostitems/
│   ├── public/
│   ├── src/
│   │   ├── Components/      # Navbar, Hero, Recently, Stat, Footer, etc.
│   │   ├── Context/         # Authentication and item state
│   │   ├── Pages/           # Home, Category, Add, About, Contact, Login/Signup
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── index.css
│   └── package.json
│
├── .gitignore
└── README.md
Main Application Flow
1. A visitor opens the landing page and can explore the purpose of
   Campus Finder.
2. A user signs up or logs in to access authenticated actions.
3. The user reports a Lost or Found item through the Add Item
   page.
4. The backend stores the item in MongoDB. If an image is supplied, it
   is uploaded through the configured Cloudinary storage.
5. Users browse listings through the category page and filter them by
   status.
6. The listing owner can mark their own item as Resolved.
7. When a newly reported item has a same-name listing with the opposite
   Lost/Found status, the backend attempts to send an email
   notification to the existing listing's contact email.
Item Categories and Statuses
Categories
- Laptop
- Phone
- Electronics
- Wallet
- Valuables
- Others
Statuses
- Lost
- Found
- Resolved
New listings default to Lost unless a valid Found status is
selected. A listing can be marked as Resolved by its uploader.
Getting Started
Prerequisites
Install the following before running the project:
- Node.js and npm
- MongoDB database (local instance or MongoDB Atlas)
- Cloudinary account for image uploads
- Email service credentials if email notifications are to be used
1. Clone the repository
git clone https://github.com/Archita-git/campus-finder.git
cd campus-finder
2. Configure the backend
cd backend
npm install
Create a .env file inside the backend/ directory. Add your own
configuration values:
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_jwt_secret
JWT_EXPIRES_IN=7d

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

EMAIL_USER=your_email_address
EMAIL_PASS=your_email_app_password

FRONTEND_URL=http://localhost:5173
Use the exact environment-variable names expected by the configuration
files in your current project. If your Cloudinary or email configuration
uses additional variables, include those as required.

Start the backend:
npm run dev
The backend uses port 5000 by default unless PORT is configured
differently.
3. Configure the frontend
Open a second terminal:
cd lostitems
npm install
npm run dev
Vite normally serves the frontend at:
http://localhost:5173
4. Build the frontend
From the lostitems/ directory:
npm run build
To run the ESLint check:
npm run lint
API Overview
The backend exposes its routes under /api.
Authentication --- /api/auth
  Method   Endpoint        Purpose
  POST   /signup       Register a user
POST   /login        Authenticate a user and return a JWT
GET    /profile      Get the authenticated user's profile
GET    /admin-only   Example admin-restricted route
GET    /count        Get the registered user count
Items --- /api/items
  Method                  Endpoint                Purpose
  GET                   /                     Retrieve all items

  GET                   /category/:category   Retrieve items in a
category

  GET                   /:id                  Retrieve an item by ID

  POST                  /                     Create an item
(authenticated;
supports image upload)

  PATCH                 /:id/resolve          Mark an item as
resolved
(authenticated;
uploader only)
GET                   /stats/resolved       Get the total number of
resolved items
Protected endpoints require the JWT in the request's Authorization
header:
Authorization: Bearer <your_jwt_token>
Data Models
User
The User model includes: - Username - Email - Password (hashed before
storage) - Role (user or admin) - Created and updated timestamps
Item
The Item model includes: - Item name - Category - Location - Date -
Contact number - Email - Image URL - Status (Lost, Found, or
Resolved) - Uploader reference - Created and updated timestamps
Security and Configuration Notes
- Keep .env files out of version control.
- Never publish MongoDB credentials, JWT secrets, Cloudinary keys, or
  email passwords.
- Use a strong, unique JWT_SECRET.
- Configure FRONTEND_URL to match the deployed frontend origin.
- Do not commit node_modules/; install dependencies using the
  package files.
- For production, configure the frontend API base URL to point to the
  deployed backend. The current source snapshot contains a localhost
  API base URL in the item context, so verify the production
  configuration before deploying.
Current UI Refinements
The following visual refinements are part of the requested Campus Finder
experience:
1. Welcome message: A short "Welcome to Campus Finder!" message
   appears above the existing landing-page hero heading.
2. Interactive category images: Category images use distinct hover
   treatments, such as lifting, floating, perspective tilt, or 3D
   rotation. The intention is for the image to appear to emerge from
   its category card, while the card layout and category navigation
   remain unchanged.
3. Existing design preserved: The original visual identity,
   category cards, application routes, and full-stack workflows are
   retained rather than replacing the application with a redesign.
Future Improvements
Possible future enhancements include: - Swipe-based item browsing within
each category. - Improved search and filtering. - More detailed item
matching. - Additional accessibility and mobile interaction refinements.

These are ideas for future development and should not be considered
implemented unless they are present in the current source code.
