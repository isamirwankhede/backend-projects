# 🔗 URL Shortener

A simple URL Shortener API built with **Node.js**, **Express.js**, **MongoDB**, and **Mongoose**. This project generates unique short URLs, redirects users to the original URL, and keeps track of visit history.

## 🚀 Features

- Generate unique short URLs
- Redirect to the original URL
- Store URLs in MongoDB
- Track visit history
- RESTful API architecture

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- ShortID

## 📁 Project Structure

```
url-shortner/
├── controller/
├── model/
├── routes/
├── connect.js
├── index.js
├── package.json
└── README.md
```

## ⚙️ Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/url-shortner.git
```

2. Navigate to the project

```bash
cd url-shortner
```

3. Install dependencies

```bash
npm install
```

4. Start MongoDB locally.

5. Run the server

```bash
npm start
```

The server will start on:

```
http://localhost:8000
```

## 📌 API Endpoints

### Create Short URL

**POST**

```
/url
```

**Request Body**

```json
{
  "url": "https://example.com"
}
```

**Response**

```json
{
  "id": "abc123"
}
```

## 📚 Learning Outcomes

This project helped me practice:

- Express.js Routing
- MongoDB & Mongoose
- REST API Development
- MVC Folder Structure
- Backend Project Organization

## 📈 Future Improvements

- Custom short URLs
- URL validation
- Analytics dashboard
- User authentication
- Expiration dates for URLs

## 👨‍💻 Author

**Sameer Wankhede**

If you found this project helpful, consider giving it a ⭐ on GitHub!
