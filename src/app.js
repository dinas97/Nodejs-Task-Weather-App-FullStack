require('dotenv').config({ quiet: true });
const geocode = require('./data/geocode');
const forecast = require('./data/forecast');

const express = require('express');
const app = express();

const port = process.env.PORT || 3002;

const path = require('path');
const publicDirectory = path.join(__dirname, '../public');
app.use(express.static(publicDirectory));

app.set('view engine', 'hbs');

const viewsDirectory = path.join(__dirname, '../views');
app.set('views', viewsDirectory);

app.get('/', (req, res) => {
  res.render('index');
});

app.get('/weather', (req, res) => {
  if (!req.query.country) {
    return res.send({
      error: 'You must provide address',
    });
  }

  geocode(req.query.country, (geoError, locationData) => {
    if (geoError) {
      return res.send(geoError);
    }

    forecast(
      locationData.Latitude,
      locationData.Longitude,
      (weatherError, weatherData) => {
        if (weatherError) {
          return res.send(weatherError);
        }

        return res.send({
          Latitude: locationData.Latitude,
          Longitude: locationData.Longitude,
          Country: weatherData.Country,
          City: weatherData.City,
          Temperature: weatherData.Temperature,
          Condition: weatherData.Condition,
        });
      },
    );
  });
});

app.use((req, res) => {
  res.status(404).send('404 Page Not Found');
});
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
