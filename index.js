const button = document.getElementById('get-loc-button');

async function getData(lat, long){
    // url - http://api.weatherapi.com/v1/current.json?key=2a1a23d339904c2fba7103610241706&q=26.4492239,80.1920584&aqi=yes

    const url = `http://api.weatherapi.com/v1/current.json?key=2a1a23d339904c2fba7103610241706&q=${lat},${long}&aqi=yes`;
    // const url = 'http://api.weatherapi.com/v1/current.json?key=2a1a23d339904c2fba7103610241706&q=26.4303095,80.2878685&aqi=yes';
    const promise = await fetch(url);

    return await promise.json();
}

async function gotLocation(position){
    const result = await getData(position.coords.latitude, position.coords.longitude);
    console.log(result);
    // console.log(position);
}

function failed(){
    console.log('Not able to fetch your location');
}

button.addEventListener('click', () => {
    navigator.geolocation.getCurrentPosition(gotLocation, failed);
});