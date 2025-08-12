
# Social Media Application Backend

This is the backend server for a simple Social Media application built with the **MERN stack** (MongoDB, Express, Node.js).  
It allows users to register, create profiles, post, follow others, like and comment on posts, and receive notifications — all using a RESTful API.

---

## Features

- User registration and login with JWT authentication
- Custom user IDs like `USER001`, `USER002`, etc.
- Create, like, and comment on posts (with optional image upload)
- Follow/unfollow users
- Real-time notifications stored in the database (without socket.io)
- Password hashing with bcrypt
- Protected routes with middleware authentication

---

## Technologies Used

- Node.js
- Express.js
- MongoDB & Mongoose
- JWT (JSON Web Tokens)
- bcrypt for password hashing
- Multer for image uploads
- dotenv for environment variables

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/socialMedia_BE.git
cd socialMedia_BE
````

### 2. Install dependencies

```bash
npm install
```

### 3. Create a `.env` file in the root folder with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/social_media_db
JWT_SECRET=your_jwt_secret_key
```

* Replace `MONGO_URI` with your MongoDB connection string
* Replace `JWT_SECRET` with a strong secret key for JWT

### 4. Start the server

```bash
npm start
```

The server will start on `http://localhost:5000`.

---

## API Endpoints

### Authentication

* **POST** `/api/auth/register` - Register a new user
* **POST** `/api/auth/login` - Login and receive a JWT token

### Users

* **GET** `/api/users/getAll` - Get all users (protected)
* **POST** `/api/users/follow/:userId` - Follow a user by their custom userId (protected)

### Posts

* **POST** `/api/posts/` - Create a post (protected) — supports image upload
* **POST** `/api/posts/:postId/like` - Like a post (protected)
* **POST** `/api/posts/:postId/comment` - Comment on a post (protected)

### Notifications

* **GET** `/api/notifications/` - Get notifications for the logged-in user (protected)

---

## Usage with Postman

1. Register a user and login to get the JWT token.
2. Use the token in the `Authorization` header as `Bearer <token>` for protected routes.
3. Test the APIs according to the endpoints described above.

---

## Folder Structure

```
socialMedia_BE/
│
├── controllers/        # Route handler functions
├── middlewares/        # Middleware functions like auth
├── models/             # Mongoose schemas/models
├── routes/             # Express route definitions
├── uploads/            # Uploaded images storage
├── utils/              # Helper functions (e.g., ID generator)
├── .env                # Environment variables (not pushed to GitHub)
├── server.js           # Entry point of the backend app
├── package.json
└── README.md
```

---

## Notes

* Make sure MongoDB is running locally or use a MongoDB cloud service.
* Passwords are hashed before storing in the database for security.
* Notifications are saved in the database and fetched on demand (no real-time sockets used).
* Uploaded images are stored in the `uploads/` folder.

---

## Contributing

Feel free to fork the repo and submit pull requests if you'd like to improve the project!

---

## License

This project is open-source and free to use.

---

If you need help or want to add features, feel free to reach out!

```
