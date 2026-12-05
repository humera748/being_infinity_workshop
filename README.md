# Being Infinity Workshop

A beginner project built in the Being Infinity Workshop, covering frontend basics and a REST API with Node.js and Express, deployed on Render.

**Live Demo:** [being-infinity-workshop-z7tp.onrender.com](https://being-infinity-workshop-z7tp.onrender.com)

## Tech Stack

HTML, CSS, JavaScript, Node.js, Express.js, Thunder Client (API testing), Render (deployment)

## Project Structure

```text
being_infinity_workshop/
├── frontend/
├── server.js
├── package.json
└── README.md
```

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/users` | Get all users |
| GET | `/api/users/randomuser` | Get a random user |
| GET | `/api/users/:id` | Get a user by ID |
| POST | `/api/users` | Create a user (`name` and `gender` required) |
| PATCH | `/api/users/:id` | Update user details |
| DELETE | `/api/users/:id` | Delete a user |

Live API: [/api/users](https://being-infinity-workshop-z7tp.onrender.com/api/users)

## Getting Started

```bash
git clone https://github.com/humera748/being_infinity_workshop.git
cd being_infinity_workshop
npm install
node server.js
```

The server runs at `http://localhost:3000`.

## Deployment

Deployed on [Render](https://render.com) as a Web Service.

- **Build command:** `npm install`
- **Start command:** `node server.js`

## Note

User data is stored in an in-memory array, so changes reset when the server restarts. On Render's free plan, the app may take a few seconds to wake up after being idle.
