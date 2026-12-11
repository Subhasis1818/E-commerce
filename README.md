
# E-Commerce Web Application

A full-stack e-commerce web application built using the MERN stack (MongoDB, Express.js, React.js, and Node.js). The application provides users with a platform to browse products, manage shopping carts, place orders, and make online payments.

## Features

- User registration and login
- JWT-based authentication
- Product listing and product details
- Shopping cart management
- Add, remove, and update product quantities
- Order placement and management
- Razorpay payment gateway integration
- Redux Toolkit for state management
- REST API integration
- MongoDB database management
- Responsive user interface

## Technologies Used

### Frontend
- React.js
- Redux Toolkit
- React Router
- JavaScript
- HTML
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT

### Payment Gateway
- Razorpay

## Project Structure

```text
E-commerce/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Subhasis1818/E-commerce.git
cd E-commerce
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 4. Environment Variables

Create a `.env` file inside the backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
```

### 5. Run the Application

Start the backend server:

```bash
cd backend
npm run dev
```

Start the frontend development server in another terminal:

```bash
cd frontend
npm run dev
```

## Payment Integration

Razorpay is used as the payment gateway for processing online transactions.

The payment workflow includes:

1. Creating a payment order from the backend.
2. Opening Razorpay Checkout on the frontend.
3. Processing the payment.
4. Verifying the payment signature on the backend.
5. Updating the order payment status.

## Security

- JWT-based authentication.
- Environment variables for sensitive credentials.
- Server-side payment verification.
- Backend validation of order details and payment amounts.

## Author

Subhasis Mohanty

GitHub: https://github.com/Subhasis1818

