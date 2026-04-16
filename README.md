# QuickMart MERN

QuickMart is a simple MERN stack product catalog app inspired by quick-commerce grocery platforms. The backend exposes a products API with MongoDB, and the frontend shows a clean shopping UI built with React and Vite.

## Tech Stack

- MongoDB Atlas + Mongoose
- Express.js
- React
- Vite
- Tailwind CSS
- Axios

## Features

- Product listing from MongoDB
- In-stock filtering on the backend
- Discount badge calculation in the UI
- Seed script with a large demo catalog
- Responsive product grid for groceries and essentials

## Completed Now

- Backend connected to MongoDB Atlas
- Product collection seeded from script
- `GET /api/products` working
- Frontend connected to backend API
- Product cards rendering from live database data

## Project Structure

```text
QuickMart_MERN/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/
└── README.md
```

## Architecture Flow

```text
User opens frontend
        |
        v
React + Vite UI
        |
        v
Home.jsx fetches /api/products
        |
        v
Express route layer
        |
        v
Controller fetches data from MongoDB
        |
        v
JSON response returned to frontend
        |
        v
ProductCard renders product grid
```

## Environment Variables

Create these files before running the app:

### `backend/.env`

```env
MONGODB_URI=your_mongodb_connection_string
PORT=8000
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

Notes:

- `MONGODB_URI` is required.
- The Cloudinary variables are read by the backend config. Keep them if you plan to use image uploads or Cloudinary integration.

### `frontend/.env`

```env
VITE_API_URL=http://localhost:8000
```

## Installation

Install dependencies in both apps:

```bash
cd backend
npm install
```

```bash
cd frontend
npm install
```

## Running Locally

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd frontend
npm run dev
```

Frontend default URL:

```text
http://localhost:5173
```

Backend default URL:

```text
http://localhost:8000
```

## Seed Demo Data

The project includes a seed script at [backend/scripts/seed.js](/Users/naveen/Desktop/QuickMart_MERN/backend/scripts/seed.js:1).

Run it after setting `MONGODB_URI`:

```bash
cd backend
node scripts/seed.js
```

What it does:

- connects to MongoDB
- deletes existing products
- inserts the demo product catalog

## API

### Health Check

`GET /`

Example response:

```json
{
  "message": "Quickmart API is running!",
  "status": "OK"
}
```

### Get All Products

`GET /api/products`

Example response shape:

```json
{
  "success": true,
  "count": 10,
  "products": []
}
```

The backend currently returns products where `inStock` is `true`.

## Available Scripts

### Backend

- `npm run dev` starts the backend with `nodemon`
- `npm start` starts the backend with Node.js

### Frontend

- `npm run dev` starts the Vite dev server
- `npm run build` creates a production build
- `npm run preview` previews the production build
- `npm run lint` runs ESLint

## Current Notes

- Product images are loaded from `frontend/public/images`.
- The search input and cart button are present in the UI, but they are not wired up yet.
- There are no automated backend tests configured yet.

## Screenshots

Add screenshots here once the UI is stable:

- Home page
- Product grid
- Category filter
- Cart drawer
- Admin upload panel

Suggested folder:

```text
docs/screenshots/
```

## Screens and Core Files

- UI entry: [frontend/src/pages/Home.jsx](/Users/naveen/Desktop/QuickMart_MERN/frontend/src/pages/Home.jsx:1)
- Product card: [frontend/src/components/ProductCard.jsx](/Users/naveen/Desktop/QuickMart_MERN/frontend/src/components/ProductCard.jsx:1)
- API route: [backend/routes/productRoutes.js](/Users/naveen/Desktop/QuickMart_MERN/backend/routes/productRoutes.js:1)
- Product model: [backend/models/Product.js](/Users/naveen/Desktop/QuickMart_MERN/backend/models/Product.js:1)

## Next Improvements

- Add search and category filtering
- Connect cart actions to state or backend storage
- Add product detail and admin CRUD flows
- Add validation, tests, and deployment docs

## Final Resume Highlights

- Full-stack MERN architecture
- Admin panel with Cloudinary image uploads
- AI-powered semantic search for multilingual queries
- Personalized recommendation-style home screen
- Cart and order placement workflow
- Store and rider allocation logic
- Trust-based delivery assignment system
