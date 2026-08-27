# contact-api Specification

## Purpose

Defines the backend HTTP service that backs the portfolio, starting with a health probe and an endpoint that accepts contact messages submitted from the site's contact form.

## Requirements

### Requirement: Runnable API service

The backend SHALL be a runnable HTTP service with a documented start command and a declared dependency manifest. It SHALL expose an OpenAPI schema describing its endpoints.

#### Scenario: Service starts

- **WHEN** a developer follows the backend README run instructions
- **THEN** the service starts and serves HTTP requests on the documented local port

#### Scenario: OpenAPI available

- **WHEN** a client requests the service's OpenAPI schema
- **THEN** the service returns a schema listing the health and contact endpoints

### Requirement: Health endpoint

The service SHALL expose `GET /health` returning HTTP 200 and a JSON body indicating the service is running.

#### Scenario: Health check succeeds

- **WHEN** a client sends `GET /health`
- **THEN** the response status is 200 and the JSON body contains a status field with value `ok`

### Requirement: Contact message endpoint

The service SHALL expose `POST /api/contact` accepting a JSON body with a required `message` string and optional `name` and `email` strings. On a valid request it SHALL record the message (log and/or in-memory store) and return HTTP 201 with a JSON acknowledgement. It SHALL NOT require authentication.

#### Scenario: Valid submission

- **WHEN** a client sends `POST /api/contact` with `{ "message": "Hello Felipe" }`
- **THEN** the response status is 201, the message is recorded server-side, and the JSON body confirms receipt

#### Scenario: Valid submission with contact details

- **WHEN** a client sends `POST /api/contact` with `name`, `email`, and `message` all populated
- **THEN** the response status is 201 and all three fields are captured in the recorded message

#### Scenario: Missing message

- **WHEN** a client sends `POST /api/contact` with no `message` field or an empty `message`
- **THEN** the response status is 422 and the body describes the validation error, and nothing is recorded

#### Scenario: Malformed body

- **WHEN** a client sends `POST /api/contact` with a body that is not valid JSON
- **THEN** the response status is 4xx and the service does not crash

### Requirement: Browser access from the site origin

The service SHALL permit cross-origin requests from the portfolio frontend's configured origin so the contact form can call `POST /api/contact` directly from the browser. The allowed origin SHALL be configurable via environment variable.

#### Scenario: Preflight from allowed origin

- **WHEN** the browser sends a CORS preflight `OPTIONS` request for `POST /api/contact` from the configured frontend origin
- **THEN** the response permits the actual request with appropriate CORS headers

### Requirement: Frontend contact form submits to the API

The frontend contact form SHALL submit the visitor's message to `POST /api/contact` at a configurable API base URL. It SHALL show a success state when the API acknowledges the message and an error state when the request fails or is rejected, without losing the visitor's typed text on error.

#### Scenario: Successful send

- **WHEN** a visitor types a message and submits the contact form and the API returns 201
- **THEN** the form shows a success confirmation and clears the input

#### Scenario: Failed send

- **WHEN** the visitor submits the contact form and the API is unreachable or returns an error
- **THEN** the form shows an error message and the visitor's typed message remains in the field
