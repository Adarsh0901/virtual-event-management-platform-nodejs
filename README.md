# virtual-event-management-platform-nodejs
A backend system for a virtual event management platform focusing on user registration, event scheduling, and participant management, all managed through in-memory data structures.

## Features

- **User Register** — User can register on the portal
- **User Login** — User can login on the portal
- **Event List** — Users can view the list of avaialable events
- **Event Create** — Organizer can create a event
- **Event Update** — Organizer can update a event
- **Event Register** — Users can register for the available events
- **Event Deregister** — Users can deregister for the registered events

## Node JS packages

| Name          | version    | Purpose                                |
| ------------- | ---------- | -------------------------------------- |
| bcrypt        | 6.0.0      | To Encrypt the passwords.              |
| dotenv        | 17.3.1     | To store the environement variables.   |
| express       | 5.2.1      | To create a express application.       |
| jsonwebtoken  | 9.0.3      | To create a JWT token                  |
| mongoose      | 9.2.1      | To connect to mongoDB                  |
| nodemailer    | 8.0.1      | To make a SMTP mail call               |


## Available RESTApi Endpoints

### 1. User Registration

#### Endpoint: POST: /users/register 

#### Request
```bash
{
    "name": String,
    "email": String,
    "password": String,
    "isOrganizer": Boolean
}
```

### 2. User Login

#### Endpoint: POST: /users/login 

#### Request
```bash
{
    "email": String,
    "password": String
}
```

### 3. Events List

#### Endpoint: GET /events

#### Request
```bash
{}
```

### 4. Event Creation

#### Endpoint: POST: /events

#### Request
```bash
{
    "eventName": String,
    "eventDescription": String,
    "maxParticipants": Number,
    "eventDate": "YYYY-MM-DD",
    "eventTime": String,
    "eventLocation": String
}
```

### 5. Event Updation

#### Endpoint: PUT: /events/:id

#### Request
```bash
{
    "eventName": String,
    "eventDescription": String,
    "maxParticipants": Number,
    "eventDate": "YYYY-MM-DD",
    "eventTime": String,
    "eventLocation": String
}
```

### 6. Register For Event

#### Endpoint: POST: /events/register/:id

#### Request
```bash
{}
```

### 7. Deregister For Event

#### Endpoint: POST: /events/deregister/:id

#### Request
```bash
{}
```