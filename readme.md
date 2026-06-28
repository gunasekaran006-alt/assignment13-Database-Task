
# Assignment 13: Database Task - REST API with Express & Mongoose 🚀

> A complete CRUD RESTful API built with Node.js, Express, and MongoDB Atlas, following industry-standard MVC Architecture.

## 🎯 Objective
The primary goal of this assignment is to create a REST API using an Express server, connect it to MongoDB via Mongoose, and implement a robust Schema and Model to perform CRUD (Create, Read, Update, Delete) operations seamlessly.

## 🛠️ Tech Stack Used
* **Runtime Environment:** Node.js
* **Backend Framework:** Express.js
* **Database:** MongoDB (Atlas Cloud)
* **ODM:** Mongoose
* **Environment Variables:** Dotenv (For Security)
* **Development Tool:** Nodemon

## 🗂️ Folder Structure (MVC Pattern)
This project strictly follows the **Model-View-Controller (MVC)** architectural pattern to ensure clean, maintainable, and scalable code.

```text
assignment13-Database-Task/
├── config/
│   └── dbConnection.config.js    # Database connection logic
├── controllers/
│   └── posts.controller.js       # Core CRUD operational logic
├── models/
│   └── posts.model.js            # Mongoose Schema and Model
├── routes/
│   └── posts.routes.js           # API Endpoints mapped to controllers
├── screenshots/                  # Output and testing evidences
├── .env                          # Environment variables (Ignored in Git)
├── .gitignore
├── package.json
└── main.js                       # Entry point of the application

```

## ⚙️ Project Setup & Installation

1. **Clone the repository:**
```bash
git clone [https://github.com/gunasekaran006-alt/assignment13-Database-Task.git]

```


2. **Navigate into the project directory:**
```bash
cd assignment13-Database-Task

```


3. **Install dependencies:**
```bash
npm install

```


4. **Environment Setup:** Create a `.env` file in the root directory and add your MongoDB Atlas URI and Port:
```env
PORT=your localport
MONGO_URI=your_mongodb_atlas_connection_string

```


5. **Start the development server:**
```bash
npm run dev

```



## 🔗 API Endpoints

| HTTP Method | Endpoint | Description | Mongoose Method Used |
| --- | --- | --- | --- |
| **GET** | `/getPosts` | Retrieves and displays all available posts from the database. | `find()` |
| **POST** | `/addPosts` | Adds a new post to the database. | `save()` |
| **PATCH** | `/post/:id` | Updates a particular post by its ID. | `findByIdAndUpdate()` |
| **DELETE** | `/delPosts/:id` | Deletes a specific post by its ID. | `findByIdAndDelete()` |

## 📸 Output & Testing Screenshots

*(Note: The screenshots verifying the API tests via Postman and the database updates in MongoDB Atlas are located in the `screenshots` folder of this repository).*

---

**Developed with ❤️ by S Gunasekaran**

```

