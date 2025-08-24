# Backend API — User Registration

Endpoint: `POST /user/register`

Description

This endpoint registers a new user in the system. The server validates the request body, hashes the password, creates the user record, and returns an auth token and the created user on success.

Content-Type

- Request: `application/json`
- Response: `application/json`

Request body (JSON)

Required fields:
- `fullname` (object)
  - `firstname` (string) — required, minimum 3 characters
  - `lastname` (string) — required
- `email` (string) — required, must be a valid email address
- `password` (string) — required, minimum 6 characters

Example request

{
  "fullname": {
    "firstname": "John",
    "lastname": "Doe"
  },
  "email": "john@example.com",
  "password": "secret123"
}

Validation rules (as implemented in `routes/user.routes.js`)

- `email` must be a valid email (`express-validator` `isEmail()`)
- `fullname.firstname` must be at least 3 characters (`isLength({min:3})`)
- `password` must be at least 6 characters (`isLength({min:6})`)

Responses

- 201 Created
  - Body: `{ "token": "<jwt-token>", "user": { ...userData } }`
  - Description: User created successfully, response includes an auth token and the created user object.

- 400 Bad Request
  - Body: `{ "errors": [ { "msg": "<message>", "param": "<field>", ... } ] }`
  - Description: Validation failed. `express-validator` returns an array of error objects.

- 500 Internal Server Error
  - Body: `{ "error": "<message>" }`
  - Description: Unexpected server error (database, hashing, etc.).

Notes / Implementation details

- The route is defined in `routes/user.routes.js` and handled by `controllers/user.controller.js`.
- The controller expects `fullname`, `email`, and `password` in the request body. `fullname` is an object with `firstname` and `lastname`.
- The controller uses a password hashing helper (`userModel.hashPassword`) and a user creation service (`userService.createUser`).
- On success the controller responds with a token and user object. (The token is set from the created user.)

Example cURL (Windows PowerShell)

```powershell
Invoke-RestMethod -Method POST -Uri http://localhost:3000/user/register -ContentType 'application/json' -Body (
  '{"fullname":{"firstname":"John","lastname":"Doe"},"email":"john@example.com","password":"secret123"}'
)
```

File location

- `backend/README.md` (this file)

If you want, I can also add a short example response body, improve wording, or add instructions for running the backend locally and testing this endpoint. 
