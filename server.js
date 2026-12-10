const fs = require('fs'); // to Read files
const path = require('path'); // to build file paths
const express = require('express');

// Keep the provided data files together in the data folder.
const dataFolder = path.join(__dirname, 'data');

const artists = JSON.parse(
  fs.readFileSync(path.join(dataFolder, 'artists.json'), 'utf8')
);
const galleries = JSON.parse(
  fs.readFileSync(path.join(dataFolder, 'galleries.json'), 'utf8')
);
const paintings = JSON.parse(
  fs.readFileSync(path.join(dataFolder, 'paintings-nested.json'), 'utf8')
);

const app = express();

// Use the same JSON response whenever a search has no matches.
function sendNotFound(response) {
  response.status(404).json({ message: 'No matching data found' });
}

function sendResults(response, results) {
  // An empty array means the requested search did not find anything.
  if (results.length === 0) {
    return sendNotFound(response);
  }

  response.json(results);
}

// Painting routes
app.get('/api/paintings', (req, res) => {
  res.json(paintings);
});

app.get('/api/painting/gallery/:id', (req, res) => {
  // URL values are strings, so convert the gallery ID before comparing.
  const galleryID = Number(req.params.id);
  const matches = paintings.filter(
    (painting) => painting.gallery.galleryID === galleryID
  );

  sendResults(res, matches);
});

app.get('/api/painting/artist/:id', (req, res) => {
  // Keep only paintings connected to this artist.
  const artistID = Number(req.params.id);
  const matches = paintings.filter(
    (painting) => painting.artist.artistID === artistID
  );

  sendResults(res, matches);
});

app.get('/api/painting/year/:min/:max', (req, res) => {
  const minYear = Number(req.params.min);
  const maxYear = Number(req.params.max);
  // Include paintings from both the minimum and maximum years.
  const matches = paintings.filter(
    (painting) =>
      painting.yearOfWork >= minYear && painting.yearOfWork <= maxYear
  );

  sendResults(res, matches);
});

app.get('/api/painting/title/:text', (req, res) => {
  // Lowercase both values so the title search ignores capitalization.
  const searchText = req.params.text.toLowerCase();
  const matches = paintings.filter((painting) =>
    painting.title.toLowerCase().includes(searchText)
  );

  sendResults(res, matches);
});

app.get('/api/painting/color/:name', (req, res) => {
  const colorName = req.params.name.toLowerCase();
  // A painting matches if any of its dominant colors has this name.
  const matches = paintings.filter((painting) =>
    painting.details.annotation.dominantColors.some(
      (color) => color.name.toLowerCase() === colorName
    )
  );

  sendResults(res, matches);
});

app.get('/api/painting/:id', (req, res) => {
  const paintingID = Number(req.params.id);
  // Find returns one painting, unlike filter which can return many.
  const painting = paintings.find(
    (item) => item.paintingID === paintingID
  );

  if (!painting) {
    return sendNotFound(res);
  }

  res.json(painting);
});

// Artist routes
app.get('/api/artists', (req, res) => {
  res.json(artists);
});

app.get('/api/artists/:country', (req, res) => {
  // Compare lowercase country names to make this search case-insensitive.
  const country = req.params.country.toLowerCase();
  const matches = artists.filter(
    (artist) => artist.Nationality.toLowerCase() === country
  );

  sendResults(res, matches);
});

// Gallery routes
app.get('/api/galleries', (req, res) => {
  res.json(galleries);
});

app.get('/api/galleries/:country', (req, res) => {
  // Compare lowercase country names to make this search case-insensitive.
  const country = req.params.country.toLowerCase();
  const matches = galleries.filter(
    (gallery) => gallery.GalleryCountry.toLowerCase() === country
  );

  sendResults(res, matches);
});

// Use the host's port when deployed, or 8080 when running locally.
const port = process.env.PORT || 8080;

app.listen(port, () => {
  console.log('Server running at port= ' + port);
});
