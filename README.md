# ThinkBoard: a MERN notes app

A full-stack notes app. You can create, view, edit and delete notes from a React front end, and the notes are saved in MongoDB through a REST API.

## Built with

- **Front end:** React, React Router, Vite, Tailwind CSS, daisyUI, Axios
- **Back end:** Node.js, Express, Mongoose
- **Database:** MongoDB
- **Rate limiting:** Upstash Redis (5 requests every 5 seconds, shared by all visitors)

## API

| Method | Route | What it does |
| --- | --- | --- |
| GET | `/api/notes` | List all notes, newest first |
| GET | `/api/notes/:id` | Get one note |
| POST | `/api/notes` | Create a note (`title` and `content` required) |
| PUT | `/api/notes/:id` | Update a note |
| DELETE | `/api/notes/:id` | Delete a note |

## Run it on your computer

You need Node.js 20.19 or newer, a MongoDB connection string and a free Upstash Redis database.

1. Clone the repo:

   ```bash
   git clone https://github.com/aboiro-stack/Note-App-MERN.git
   cd Note-App-MERN
   ```

2. Copy `backend/.env.example` to `backend/.env` and fill in your values.

3. Start the back end:

   ```bash
   cd backend
   npm install
   npm run dev
   ```

4. In a second terminal, start the front end:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. Open http://localhost:5173.

## Good to know

There are no user accounts, so anyone who can open the app can see, edit and delete every note.
