# Art Collection API

**COMP 3612 | Assignment 3**

A small REST API for exploring paintings, artists, and galleries. Built with
Node.js and Express, it reads its collection from the JSON files in `data/`.

## Get it running

You’ll need [Node.js](https://nodejs.org/) and npm.

```bash
npm install
npm start
```

The server runs at **http://localhost:8080**. Try a request such as:

```text
http://localhost:8080/api/painting/433
```

Stop the server with `Ctrl+C`. When deploying, the app uses the hosting
platform’s `PORT` environment variable if one is provided.

## API guide

### Paintings

| Method | Endpoint | Returns |
| --- | --- | --- |
| `GET` | `/api/paintings` | The full painting collection |
| `GET` | `/api/painting/:id` | A painting by its ID |
| `GET` | `/api/painting/gallery/:id` | Paintings in a gallery |
| `GET` | `/api/painting/artist/:id` | Paintings by an artist |
| `GET` | `/api/painting/year/:min/:max` | Paintings within an inclusive year range |
| `GET` | `/api/painting/title/:text` | Paintings whose titles contain the text |
| `GET` | `/api/painting/color/:name` | Paintings with a matching dominant color |

### Artists and galleries

| Method | Endpoint | Returns |
| --- | --- | --- |
| `GET` | `/api/artists` | All artists |
| `GET` | `/api/artists/:country` | Artists with a matching nationality |
| `GET` | `/api/galleries` | All galleries |
| `GET` | `/api/galleries/:country` | Galleries in a matching country |

Title, color, and country searches ignore capitalization. Searches for a
specific painting, or filtered results, return `404` with a JSON message when
there are no matches.

## Try the assignment examples

These requests target the deployed Vercel server. No local setup is needed.

| Check | Request |
| --- | --- |
| All paintings | [`/api/paintings`](https://comp-3612-assignment-3-node.vercel.app/api/paintings) |
| Painting 433 | [`/api/painting/433`](https://comp-3612-assignment-3-node.vercel.app/api/painting/433) |
| Nonexistent painting ID | [`/api/painting/43374534856`](https://comp-3612-assignment-3-node.vercel.app/api/painting/43374534856) |
| Paintings in gallery 7 | [`/api/painting/gallery/7`](https://comp-3612-assignment-3-node.vercel.app/api/painting/gallery/7) |
| No paintings in this gallery | [`/api/painting/gallery/43374534856`](https://comp-3612-assignment-3-node.vercel.app/api/painting/gallery/43374534856) |
| Paintings by artist 106 | [`/api/painting/artist/106`](https://comp-3612-assignment-3-node.vercel.app/api/painting/artist/106) |
| No paintings for this artist | [`/api/painting/artist/43374534856`](https://comp-3612-assignment-3-node.vercel.app/api/painting/artist/43374534856) |
| Paintings from 1850 to 1900 | [`/api/painting/year/1850/1900`](https://comp-3612-assignment-3-node.vercel.app/api/painting/year/1850/1900) |
| No paintings in this year range | [`/api/painting/year/2200/2400`](https://comp-3612-assignment-3-node.vercel.app/api/painting/year/2200/2400) |
| Titles containing “self” | [`/api/painting/title/self`](https://comp-3612-assignment-3-node.vercel.app/api/painting/title/self) |
| Title search with no matches | [`/api/painting/title/dfjkghdfkgh`](https://comp-3612-assignment-3-node.vercel.app/api/painting/title/dfjkghdfkgh) |
| Paintings with the color “NAPA” | [`/api/painting/color/NAPA`](https://comp-3612-assignment-3-node.vercel.app/api/painting/color/NAPA) |
| Paintings with the color “coffee bean” | [`/api/painting/color/coffee%20bean`](https://comp-3612-assignment-3-node.vercel.app/api/painting/color/coffee%20bean) |
| Color search with no matches | [`/api/painting/color/kcvhvxchbkcj`](https://comp-3612-assignment-3-node.vercel.app/api/painting/color/kcvhvxchbkcj) |
| All artists | [`/api/artists`](https://comp-3612-assignment-3-node.vercel.app/api/artists) |
| Artists from the Netherlands | [`/api/artists/Netherlands`](https://comp-3612-assignment-3-node.vercel.app/api/artists/Netherlands) |
| Artist country search with no matches | [`/api/artists/sdfjjsdf`](https://comp-3612-assignment-3-node.vercel.app/api/artists/sdfjjsdf) |
| All galleries | [`/api/galleries`](https://comp-3612-assignment-3-node.vercel.app/api/galleries) |
| Galleries in France | [`/api/galleries/france`](https://comp-3612-assignment-3-node.vercel.app/api/galleries/france) |
| Gallery country search with no matches | [`/api/galleries/kcvhvxchbkcj`](https://comp-3612-assignment-3-node.vercel.app/api/galleries/kcvhvxchbkcj) |
