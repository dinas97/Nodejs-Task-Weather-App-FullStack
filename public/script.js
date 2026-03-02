let form = document.getElementById('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  weatherFun();
  form.reset();
});

const errorF = document.getElementById('error');
const LatitudeF = document.getElementById('Latitude');
const LongitudeF = document.getElementById('Longitude');
const TemperatureF = document.getElementById('Temperature');
const locationf = document.getElementById('location');

let weatherFun = async () => {
  try {
    const country = document.getElementById('country').value;
    const res = await fetch('http://localhost:3002/weather?country=' + country);
    const data = await res.json();

    if (data.error) {
      console.log(data);
      errorF.style.display = 'block';
      locationf.style.display = 'none';
      LatitudeF.style.display = 'none';
      TemperatureF.style.display = 'none';
      LongitudeF.style.display = 'none';
      errorF.innerText = String(data.error);
      LatitudeF.innerText = '';
      LongitudeF.innerText = '';
      TemperatureF.innerText = '';
    } else {
      errorF.style.display = 'none';
      locationf.style.display = 'block';
      LatitudeF.style.display = 'block';
      TemperatureF.style.display = 'block';
      LongitudeF.style.display = 'block';
      errorF.innerText = '';
      locationf.innerText = `🌍 Location : ${country}`;
      LatitudeF.innerText = `🌐 Latitude : ${data.Latitude}`;
      LongitudeF.innerText = `🌐 Longitude : ${data.Longitude}`;
      TemperatureF.innerText = `⛅ Temperature : ${data.Temperature}`;
    }
  } catch (e) {
    console.log(e);
  }
};
