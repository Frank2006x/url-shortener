# URL Shortener

> **Note:** This is a club assignment project, not a personal project.

A simple and efficient URL shortening service built with Node.js and Express. This application allows you to create short URLs, track click statistics, and redirect users to the original long URLs.

## Features

- 🔗 **URL Shortening**: Convert long URLs into short, manageable links
- 📊 **Click Tracking**: Monitor how many times each shortened URL has been accessed
- 💾 **Persistent Storage**: All URLs are stored in a JSON file for persistence
- ✅ **URL Validation**: Ensures only valid URLs are shortened
- 🔄 **Duplicate Detection**: Reuses existing short codes for already shortened URLs

## Prerequisites

- Node.js (v14 or higher recommended)
- npm (Node Package Manager)

## Installation

1. Clone or download this repository

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

### Starting the Server

```bash
node index.js
```

The server will start on `http://localhost:3000`

### API Endpoints

#### 1. Shorten a URL

**POST** `/shorten`

Create a shortened URL from a long URL.

**Request Body:**

```json
{
  "longUrl": "https://www.example.com/very/long/url/path"
}
```

**Response:**

```json
{
  "shortCode": "abc123",
  "shortUrl": "http://localhost:3000/abc123"
}
```

**Example using curl:**

```bash
curl -X POST http://localhost:3000/shorten -H "Content-Type: application/json" -d "{\"longUrl\":\"https://www.example.com\"}"
```

![POST /shorten Example](https://github.com/Frank2006x/url-shortener/blob/main/image/1.png)

#### 2. Redirect to Original URL

**GET** `/:code`

Redirects to the original long URL and increments the click counter.

**Example:**

```
http://localhost:3000/abc123
```

This will redirect you to the original URL and increment the click count.

#### 3. Get URL Statistics

**GET** `/stats/:code`

Retrieve statistics for a shortened URL.

**Response:**

```json
{
  "longUrl": "https://www.example.com/very/long/url/path",
  "clicks": 42
}
```

**Example using curl:**

```bash
curl http://localhost:3000/stats/abc123
```

![GET /stats/:code Example](https://github.com/Frank2006x/url-shortener/blob/main/image/3.png)

## Data Storage

All shortened URLs are stored in `urls.json` in the following format:

```json
{
  "abc123": {
    "longUrl": "https://www.example.com",
    "clicks": 5
  }
}
```

## Dependencies

- **express**: Web framework for Node.js
- **nanoid**: Secure, URL-friendly unique ID generator
- **validator**: String validation and sanitization library
- **fs**: File system module for persistent storage

## Error Handling

- **400 Bad Request**: Returned when an invalid URL is provided
- **404 Not Found**: Returned when a short code doesn't exist in the database

## Configuration

You can modify the following settings in `index.js`:

- `PORT`: Change the server port (default: 3000)
- `DATA_FILE`: Change the storage file name (default: urls.json)
- Short code length: Modify the `nanoid(6)` parameter to change the length of generated codes

## License

ISC

## Contributing

Feel free to submit issues or pull requests for improvements!
