const search = document.querySelector('.search');


let timezone = document.querySelector('.time')
setInterval(() => {
    const time = new Date().toLocaleString("en-AU", {
    timeZone: "Australia/Sydney"

});

timezone.innerHTML = time;
    
}, 1000);

async function weatherdata() {
    try{
        let cityname = document.querySelector('input').value.toLowerCase();
        let response =  await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=a4b5b9873ad02a787de272badac15616&units=metric`);
        if(!response.ok){
            throw new Error('No data found')
        }
        
        let data = await response.json();
        console.log(data);
        document.querySelector('.city').textContent = data.name;
        document.querySelector('h4').textContent = `${data.main.temp}C Min:${data.main.temp_min}  Max:${data.main.temp_max}`;

    }
    catch(error){
        console.error(error)
    }
    
}
async function default1() {
    try{
        let response =  await fetch(`https://api.openweathermap.org/data/2.5/weather?q=Sydney&appid=a4b5b9873ad02a787de272badac15616&units=metric`);
        if(!response.ok){
            throw new Error('No data found')
        }
        
        let data = await response.json();
        console.log(data);
        document.querySelector('.city').textContent = data.name;
        document.querySelector('h4').textContent = `${data.main.temp}C Min:${data.main.temp_min}  Max:${data.main.temp_max}`;

    }
    catch(error){
        console.error(error)
    }
    
}
default1()

search.addEventListener('click',()=>{
    weatherdata();
})