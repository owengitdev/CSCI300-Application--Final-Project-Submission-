# CSCI300-Application--Final-Project-Submission-


# Music API

A REST API for browsing and managing music, including artists, albums, tracks, playlists, and playback.

## Features

- Browse artists, albums, and tracks
- Search the music catalog
- Create and manage playlists
- Retrieve playback and metadata information


## Getting Started 

1. Install dependencies.
2. Configure the API environment variables.
3. Start the server.



## Configuration 

Set the required environment variables before starting the application. Common settings include the server port, database connection, and authentication credentials.



## Music API Overview


| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/artists` | List artists |
| `GET` | `/artists/:id` | Get an artist |
| `GET` | `/albums` | List albums |
| `GET` | `/albums/:id` | Get an album |
| `GET` | `/tracks` | List tracks |
| `GET` | `/tracks/:id` | Get a track |
| `GET` | `/playlists` | List playlists |
| `POST` | `/playlists` | Create a playlist |
| `GET` | `/search?q=...` | Search the catalog |


## Responses

Successful requests return JSON data. Errors return a JSON object with an error message and an appropriate HTTP status code.

## Authentication

Protect write operations and user-specific resources with an authentication token supplied in the `Authorization` header.

```http
Authorization: Bearer <token>
```

## Development

Run the test suite and lint checks before submitting changes within the application. 

## License

Specify the project license here in order to ensure no legal lawsuits. 