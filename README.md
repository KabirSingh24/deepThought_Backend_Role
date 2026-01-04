# DeepThought Backend Assignment – Event Management API

**Candidate:** Kabir Singh  
**Role Applied:** Backend Engineering Intern  
**Tech Stack:** Node.js, Express.js, MongoDB  

---

## Overview

This project implements the backend API for managing events as specified in the DeepThought assignment.  
The implementation focuses on correctness, clarity, and problem-solving while working with incomplete requirements.

---

## Project Structure

.
├── server.js
├── db.js
├── routes/
│ └── events.js
├── package.json
└── README.md

---

## Base API URL
/api/v3/app/events

---

## Event Data Model

```json
{
  "_id": "ObjectId",
  "type": "event",
  "uid": 18,
  "name": "Event Name",
  "tagline": "Short tagline",
  "schedule": "2026-01-10T10:00:00Z",
  "description": "Event description",
  "files": {
    "image": "image_url"
  },
  "moderator": "Moderator Name",
  "category": "Category",
  "sub_category": "Sub-category",
  "rigor_rank": 5,
  "attendees": []
}
```

---
## API Endpoints

### Create Event  
**POST** `/api/v3/app/events`

### Get Event by ID  
**GET** `/api/v3/app/events?id=<event_id>`

### Get Latest Events (Paginated)  
**GET** `/api/v3/app/events?type=latest&limit=5&page=1`

### Update Event  
**PUT** `/api/v3/app/events/:id`

### Delete Event  
**DELETE** `/api/v3/app/events/:id`

---

## Database

- **Database:** MongoDB Atlas  
- **Connection:** Single shared connection instance  
- **Database Name:** `dt_assignment`  
- **Collection:** `events`

---

## Environment Variables

- `MONGO_URI` – MongoDB connection string

---

## Assumptions

- `uid` is fixed as `18`
- `type` is always `"event"`
- `attendees` is initialized as an empty array
- Image is optional
- No authentication required
- No soft deletes specified

---

## Error Handling

- Try–catch around all database operations
- `400` for invalid queries
- `500` for server errors

---

## Fair AI Usage Declaration

- AI was not used to write the code
- Code was written manually
- This documentation explains the author’s own reasoning

---

## Final Notes

- Solution prioritizes clarity and correctness
- Structure is scalable and production-friendly
- All design choices are intentional and documented

---

**Submitted by:** Kabir Singh  
**Assignment:** DeepThought Backend Engineering Intern
