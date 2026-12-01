# MultyDocs API Documentation

## Overview

MultyDocs is a certificate management platform that supports bulk certificate generation, email delivery, and certificate authentication. This document describes the backend API.

- **Framework:** Express (TypeScript)
- **Database:** MongoDB (via Mongoose)
- **File Storage:** Cloudflare R2 (S3-compatible)
- **Email Service:** AWS SES
- **Base Path:** `/api/v1`
- **Hosting:** Vercel

## Architecture

```
backend/
├── src/
│   ├── index.ts                 # App entry point
│   ├── v1/
│   │   ├── index.ts             # v1 router
│   │   └── routes/
│   │       ├── certificate/
│   │       │   ├── certificate.route.ts
│   │       │   └── certificate.controller.ts
│   ├── middleware/
│   │   ├── upload.middleware.ts
│   │   ├── ratelimit.middleware.ts
│   │   └── error.middleware.ts
│   └── constants/
│       ├── env.ts               # Environment variables
│       └── constants.ts         # HTTP status codes, CORS, S3 client, Multer config
```

### File roles

| File | Purpose |
|------|---------|
| `.route.ts` | Defines route paths and attaches middleware/controllers |
| `.service.ts` | Contains business logic |
| `.controller.ts` | Handles HTTP requests and responses |

## Authentication

Some endpoints require authentication via a session token. When required, the token must be sent in the request headers.

| Header | Description |
|--------|-------------|
| `session-token` | User session token obtained after login |
| `user-id` | Unique identifier of the authenticated user |

## Rate Limiting

The API applies rate limits to prevent abuse:

| Endpoint Group | Window | Max Requests |
|----------------|--------|--------------|
| Account GET | 15 minutes | 100 |
| Account POST | 15 minutes | 15 |
| Account PUT | 15 minutes | 5 |
| Certificate upload | 15 minutes | 10 |

Exceeding the limit returns HTTP 429 with the message: "Too many requests, please try again after 15 minutes".

## Error Responses

All errors follow this structure:

```json
{
  "success": false,
  "message": "Error description"
}
```

| Status Code | Meaning |
|-------------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 404 | Not Found |
| 413 | Payload Too Large (file exceeds 5 MB) |
| 429 | Too Many Requests |
| 500 | Internal Server Error |

## Data Schemas

### User

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `_id` | UUID | Yes | - | Primary key |
| `name` | String | Yes | - | User full name |
| `email` | String | Yes | - | User email address |
| `password` | String | Yes | - | Hashed using bcrypt |
| `acc_authenticated` | Boolean | No | `false` | Whether account is verified |
| `credit` | Number | No | `100` | Prepaid credit balance |
| `organization` | UUID | No | - | Foreign key to Organization |
| `org_authenticated` | Boolean | No | `false` | Whether organization is verified |
| `acc_created` | DateTime | No | `now()` | Account creation timestamp |

### Organization

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `_id` | UUID | Yes | - | Primary key |
| `user` | UUID | Yes | - | Foreign key to User (owner) |
| `name` | String | Yes | - | Organization name |
| `address` | String | Yes | - | Organization address |
| `document` | String | No | - | URL of document stored in R2 |
| `verified` | Boolean | No | `false` | Whether organization is verified |

### Certificate

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | UUID | Yes | Primary key |
| `user` | UUID | Yes | Foreign key to User |
| `org` | UUID | Yes | Foreign key to Organization |
| `template` | String | Yes | URL of the certificate template |
| `value` | String[] | No | Field values, e.g. `["name", "college", "1st place"]` |
| `position` | Number[] | No | Coordinates, e.g. `[[x1, y1], [x2, y2]]` |
| `timestamp` | DateTime | No | Creation timestamp |

### OTP

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `_id` | UUID | Yes | Primary key |
| `receiver` | UUID | Yes | Foreign key to recipient |
| `email` | String | Yes | Email address for OTP delivery |
| `created` | Number | No | Creation timestamp |
| `expiry` | Number | No | Expiry timestamp |

### Coupon

| Field | Type | Required | Default | Description |
|-------|------|----------|---------|-------------|
| `_id` | UUID | Yes | - | Primary key |
| `value` | String | Yes | - | Coupon code, unique (e.g. `PILLAI1000`, `FREEFORALEGRIA`, `EARLY100`) |
| `limit` | Number | No | `100` | Maximum number of uses |
| `expiry` | Date | No | - | Expiry date |
| `users` | String[] | No | - | List of user IDs who used the coupon |

> Note: `PILLAI1000` and `FREEFORALEGRIA` work only for accounts associated with Pillai University.

## Endpoints

### Health Check

**GET** `/api/v1/`

Returns API version and available route information.

**Headers:** None

**Body:** None

**Success Response (200):**

```json
{
  "success": true,
  "version": "v1",
  "routes": {
    "/certificate": {
      "post": {
        "contentType": "multipart/form-data",
        "fieldName": "file",
        "maxSize": "5 MB",
        "authentication": "not required",
        "successResponse": {
          "status": 200,
          "data": {
            "id": "550e8400-e29b-41d4-a716-446655440000"
          }
        },
        "possibleErrors": {
          "400": "No file provided",
          "413": "File exceeds size limit",
          "500": "Upload failed"
        }
      }
    }
  }
}
```

---

### Upload Certificate Template

**POST** `/api/v1/certificate`

Uploads a certificate template image (PNG or JPG) to Cloudflare R2 storage.

**Headers:** None

**Body:** `multipart/form-data`

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `file` | File | Yes | Certificate template image (PNG/JPG), max 5 MB |

**Success Response (200):**

```json
{
  "id": "550e8400-e29b-41d4-a716-446655440000"
}
```

**Error Responses:**

| Status | Description |
|--------|-------------|
| 400 | No file provided |
| 413 | File exceeds 5 MB size limit |
| 500 | Upload failed |

---

### Planned Endpoints (Not Yet Implemented)

The following endpoints are documented in the project plan but are not currently implemented in the backend source code:

#### User

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/user` | Create user account | No |
| GET | `/api/v1/user/:id` | Get user profile | Yes |
| PUT | `/api/v1/user/change-password/:id` | Change password | Yes |
| DELETE | `/api/v1/user/delete-acc/:id` | Delete account | Yes |

#### Certificate

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/certificate/` | Bulk certificate generation | Yes |
| GET | `/api/v1/certificate/:id/` | Get certificate by ID | No |

#### Email

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/v1/email/send-otp` | Send OTP email | Yes |
| POST | `/api/v1/email/send-certificate` | Send certificate by email | Yes |

#### Admin

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/v1/user` | List all users |
| GET | `/api/v1/user/:id` | Get user by ID |
| POST | `/api/v2/user/credit` | Add user credits |
| POST | `/api/v2/user/authenticate` | Authenticate user |
| POST | `/api/v2/org/authenticate` | Authenticate organization |

#### Cron Jobs

| Method | Endpoint | Frequency | Description |
|--------|----------|-----------|-------------|
| DELETE | `/api/v1/corn/delete-otp` | Every 15 minutes | Delete expired OTPs |
| DELETE | `/api/v1/corn/delete-coupon` | Every 24 hours | Delete expired coupons |

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Server port |
| `CLOUDFLARE_ACCOUNT_ID` | Cloudflare account ID |
| `CLOUDFLARE_R2_ACCESS_KEY_ID` | R2 access key ID |
| `CLOUDFLARE_R2_SECRET_ACCESS_KEY` | R2 secret access key |
| `CLOUDFLARE_R2_BUCKET_NAME` | R2 bucket name |
| `CLOUDFLARE_R2_PUBLIC_URL` | R2 public URL |
| `SERVER` | Environment (`production` or `development`) |

## CORS Configuration

Cross-Origin Resource Sharing is enabled with credentials. Allowed origins:

- Development: all origins
- Production: `https://multydocs.in`, `https://app.multydocs.in`, `https://account.multydocs.in`, `https://www.multydocs.in`

Allowed methods: GET, POST, PUT, DELETE
