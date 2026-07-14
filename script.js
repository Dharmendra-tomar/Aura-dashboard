// weather Widget,Display time.
const DateHtml = document.querySelector('.date');
const MonthHtml = document.querySelector('.month');
const Weekday = document.querySelector('.weekday');
const hourmin = document.querySelector('.hourmin');
const MainImage = document.querySelector('.mainimg');
const ltAura = document.querySelector('.ltaura');
const Nav = document.querySelector('.nav');
const LogoIcon = document.querySelector('.logoicon');
const WeatherWidget = document.querySelector('.weatherwidget');
const footerContainer = document.querySelector('.footerContainer');
const temperature = document.querySelector('.temperature');
const weatherSpan = document.querySelector('.weatherSpan');
const cloudSun = document.querySelector('.cloudSun');
const IconsNav = document.querySelector('#iconsnav');
const Degree = document.querySelector('.degree');
const Location = document.querySelector('.location');
const mainscreen = document.querySelector('.mainscreen');
const conditionSpan = document.querySelector('.conditionspan');
const humidity = document.querySelector('.humidity');
const windSpeed = document.querySelector('.windspeed');
const weatherCondition = document.querySelector('.weathercondition');
const themeOfScreen = document.querySelector('.themeicon');
const themeIcon = document.querySelector('#iconsnav');
const weatherEmoji = document.querySelector('.weatheremoji');
let body = document.querySelector('body');
let data = localStorage.getItem('themestore')
if (data === null) {
    localStorage.setItem('themestore', 'light')
} else {
    if (data === "dark") {
        themeIcon.className = "ri-moon-fill";
        themeIcon.style.color = "white"
        body.classList.add('dark')
    } else {
        themeIcon.className = "ri-sun-line";
        themeIcon.style.color = "white"
        body.classList.remove('dark')
    }
}
themeIcon.addEventListener('click', () => {
    let theme = localStorage.getItem('themestore');
    console.log(body)
    if (theme === "dark") {
        themeIcon.className = "ri-sun-line";
        localStorage.setItem("themestore", "light");
        body.classList.remove('dark')
    } else {
        themeIcon.className = "ri-moon-fill";
        localStorage.setItem("themestore", "dark");
        body.classList.add('dark')
    }
})

function updateClock() {
    const now = new Date();
    // India time
    const indiaNow = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
    );
    const time = now.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit"
    });
    const day = now.toLocaleDateString("en-US", {
        weekday: "short"
    });
    const month = now.toLocaleDateString("en-US", {
        month: "short"
    });
    const date = now.getDate();
    hourmin.textContent = time;
    Weekday.textContent = day;
    MonthHtml.textContent = month;
    DateHtml.textContent = date + " ";

    setDynamic(indiaNow.getHours())
}

updateClock()
setInterval(() => {
    updateClock()
}, 60 * 1000);

function dynamicStyling() {
    Nav.style.backgroundColor = 'rgba(25, 24, 24, 0.3)'
    WeatherWidget.style.backgroundColor = 'rgba(25, 24, 24, 0.3)'
    footerContainer.style.backgroundColor = 'rgba(25, 24, 24, 0.3)'
    hourmin.style.color = "white"
    ltAura.style.color = "white"
    temperature.style.color = "white"
    weatherSpan.style.color = "white"
    cloudSun.style.backgroundColor = 'rgba(78,66,78,0.45)'
    IconsNav.style.color = "white"
}

function setDynamic(hour) {
    if (hour >= 20 || hour < 5) {
        MainImage.innerHTML = `<img src="./black.png" alt="" />`
        dynamicStyling()
        weatherCondition.style.color = '#7f8596'
    } else if (hour >= 17) {
        MainImage.innerHTML = `<img src="./evening.png" alt="" />`
        dynamicStyling()
        weatherCondition.style.color = '#7f8596'
    } else if (hour >= 5 && hour < 12) {
        MainImage.innerHTML = `<img src="./light.png" alt="" />`
    } else {
        MainImage.innerHTML = `<img src="./afternoon.png" alt="" />`
    }
}

const weatherCodeMap = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing Rime Fog",
    51: "Light Drizzle",
    53: "Moderate Drizzle",
    55: "Dense Drizzle",
    56: "Light Freezing Drizzle",
    57: "Dense Freezing Drizzle",
    61: "Slight Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    66: "Light Freezing Rain",
    67: "Heavy Freezing Rain",
    71: "Slight Snowfall",
    73: "Moderate Snowfall",
    75: "Heavy Snowfall",
    77: "Snow Grains",
    80: "Slight Rain Showers",
    81: "Moderate Rain Showers",
    82: "Violent Rain Showers",
    85: "Slight Snow Showers",
    86: "Heavy Snow Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Slight Hail",
    99: "Thunderstorm with Heavy Hail"
};
const weatherIcons = {
    0: "☀️",
    1: "🌤️",
    2: "⛅",
    3: "☁️",

    45: "🌫️",
    48: "🌫️",

    51: "🌦️",
    53: "🌦️",
    55: "🌧️",

    56: "🌧️",
    57: "🌧️",

    61: "🌦️",
    63: "🌧️",
    65: "🌧️",

    66: "🌧️",
    67: "🌧️",

    71: "🌨️",
    73: "❄️",
    75: "❄️",

    77: "❄️",

    80: "🌦️",
    81: "🌧️",
    82: "⛈️",

    85: "🌨️",
    86: "❄️",

    95: "⛈️",
    96: "⛈️",
    99: "⛈️"
};
navigator.geolocation.getCurrentPosition(async (position) => {
    let latitugePosition = position.coords.latitude;
    let longitudePosition = position.coords.longitude;

    Degree.innerHTML = `Loading...`
    conditionSpan.textContent = `Loading...`
    humidity.textContent = `Loading...`
    windSpeed.textContent = `Loading...`
    Location.textContent = 'Loading...'

    try {
        let data = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitugePosition}&longitude=${longitudePosition}&current=temperature_2m,apparent_temperature,relative_humidity_2m,weather_code,wind_speed_10m,precipitation&timezone=auto`)
        let respone = await data.json()
        Degree.innerHTML = `${respone.current.temperature_2m} <sup class="sup"> <i class="ri-circle-line"></i></sup>`

        conditionSpan.textContent = weatherCodeMap[respone.current.weather_code];
        weatherEmoji.textContent = weatherIcons[respone.current.weather_code]
        humidity.textContent = respone.current.relative_humidity_2m + `${respone.current_units.relative_humidity_2m}`
        windSpeed.textContent = respone.current.wind_speed_10m + `${respone.current_units.wind_speed_10m}`
    } catch (error) {
        Degree.innerHTML = `Sorry,Api failed`
        conditionSpan.textContent = `Sorry,Api failed`
        humidity.textContent = `Sorry,Api failed`
        windSpeed.textContent = `Sorry,Api failed`
    }

    try {
        let location = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitugePosition}&lon=${longitudePosition}&format=json`);
        let locationres = await location.json()
        Location.textContent = `${locationres.address.suburb},${locationres.address.state_district},${locationres.address.state}`
    } catch (error) {
        Location.textContent = 'Sorry, api is not working'
    } 

});

const todoAppButton = document.querySelector('#todoApp');
const todoAppMain = document.querySelector('.todoappmain');
const BackToDashboard = document.querySelector('.backtodashboard');
const todoForm = document.querySelector('.todoform');
const todoBtn = document.querySelector('#todobtn');
const title = document.querySelector("#tasktitle");
const detail = document.querySelector("#taskdetail");
const quote = document.querySelector('#quote');
const quoteAppMain = document.querySelector('.quoteappmain');
const quoteContain = document.querySelector('.quotecontain');
const quoteToDashboard = document.querySelector('.quotetodashboard');
const timerApp = document.querySelector('#timerApp');
const timerAppMain = document.querySelector('.timerappmain');
const timerToDashboard = document.querySelector('.timertodashboard');
const ImportantCheck = document.querySelector('#importantcheck');
const taskShowSection = document.querySelector('.righttodo');
const taskTodoCard = document.querySelector('.tasktodo');
const totalNum = document.querySelector('#totalnum');
const completedNum = document.querySelector('#completednum');
const pendingNum = document.querySelector('#pendingnum');

let TodoArr = JSON.parse(localStorage.getItem('tasks')) || [];

function taskProgress() {
    totalNum.textContent = TodoArr.length;
    let doneTaskNum = 0;
    TodoArr.forEach((elem) => {
        if (elem.isCompleted === true) {
            doneTaskNum++
        }
    })
    let remainTaskNum = TodoArr.length - doneTaskNum;
    completedNum.textContent = doneTaskNum;
    pendingNum.textContent = remainTaskNum;
}
todoAppButton.addEventListener("click", (e) => {
    mainscreen.style.display = "none"
    todoAppMain.style.display = "block"
    showTodoTask()
    taskProgress()
    noTaskDisplay()
});

BackToDashboard.addEventListener("click", (e) => {
    todoAppMain.style.display = "none"
    mainscreen.style.display = "block"
})

todoForm.addEventListener("submit", (e) => {
    e.preventDefault()

    if (title.value.trim() === "" || detail.value.trim() === "") {
        alert("Fill form Correctly.")
        return
    }
    let taskObj;
    if (ImportantCheck.checked) {
        let impTitle = title.value + " (Imp)"
        taskObj = {
            title: impTitle,
            detail: detail.value,
            important: ImportantCheck.checked,
            isCompleted: false
        }
    } else {
        taskObj = {
            title: title.value,
            detail: detail.value,
            important: ImportantCheck.checked,
            isCompleted: false
        }
    }

    TodoArr.push(taskObj);
    localStorage.setItem("tasks", JSON.stringify(TodoArr))
    todoForm.reset()
    showTodoTask()
    taskProgress()
})

function showTodoTask() {
    taskShowSection.innerHTML = "";
    TodoArr.forEach((elem, index) => {
        taskShowSection.innerHTML += `<div class="tasktodo ${elem.isCompleted ? 'fadechecktask' : ""}" >
            <div class="tasktodohead">
              <h2>${elem.title}</h2>
              <div class="taskfunction">
                <div class="checkall">
                  <img onClick='completedTask(${index})' width="24" src="./icons8-check-all-96.png" alt="" />
                </div>
                <div class="waste">
                  <img onClick='deletionTask(${index})' width="24" src="./icons8-waste-sorting-96.png" alt="" />
                </div>
              </div>
            </div>
            <div class="taskbody">
              <p>
                ${elem.detail}
              </p>
            </div>
          </div>`
    })
}

function deletionTask(index) {
    let deletedTask = TodoArr.findIndex((elem, inx) => inx === index);
    TodoArr.splice(deletedTask, 1);
    localStorage.removeItem('tasks');
    localStorage.setItem('tasks', JSON.stringify(TodoArr));
    showTodoTask()
    taskProgress()
    noTaskDisplay()
}

function noTaskDisplay() {
    let localTask = JSON.parse(localStorage.getItem('tasks'));
    if (localTask === null || localTask.length === 0) {
        taskShowSection.innerHTML = `<div class="notask">
            <h1>No task</h1>
          </div>`
    }
}

function completedTask(index) {
    let taskCompleted = TodoArr.find((elem, inx) => {
        if (inx === index) {
            return elem
        }
    });
    taskCompleted.isCompleted = !taskCompleted.isCompleted

    TodoArr.splice(index, 1, taskCompleted);
    localStorage.removeItem('tasks');
    localStorage.setItem('tasks', JSON.stringify(TodoArr));
    showTodoTask()
    taskProgress()
}

quote.addEventListener('click', (e) => {
    mainscreen.style.display = "none"
    quoteAppMain.style.display = "flex"
    quoteApi()
})

const changeQuote = document.querySelector('.changequotebtn');

changeQuote.addEventListener('click', () => {
    quoteApi()
})

async function quoteApi() {
    quoteContain.textContent = 'Loading...'
    try {
        let data = await fetch('https://dummyjson.com/quotes/random');
        let response = await data.json()
        quoteContain.textContent = ` ${response.quote} `
    } catch (error) {
        quoteContain.textContent = 'Sorry,some internal error in Api'
    }
}

quoteToDashboard.addEventListener("click", () => {
    mainscreen.style.display = "block"
    quoteAppMain.style.display = "none"
})

timerApp.addEventListener('click', () => {
    timerAppMain.style.display = "flex"
    mainscreen.style.display = "none"
})

timerToDashboard.addEventListener('click', () => {
    mainscreen.style.display = "block"
    timerAppMain.style.display = "none"
})

const timeDefault = document.querySelector('.timedefault');
const timerValue = document.querySelector('#timervalue');
const start = document.querySelector('.start');
const pause = document.querySelector('.pause');
const reset = document.querySelector('.reset');
const focus = document.querySelector('.focus');
const minuteSpan = document.querySelector('#minutespan');
const secondSpan = document.querySelector('#secondspan')

let timerInterval;
let minutes = 0;
let seconds = 0;
let isPause = false;
let pauseSession;
start.addEventListener("click", (e) => {
    clearInterval(timerInterval)
    if (isPause) {
        if (pauseSession === focus.textContent) {
            minuteSpan.textContent = minutes;
            secondSpan.textContent = seconds;
            timerInterval = setInterval(() => {
                if (seconds === 0 && minutes === 0) {
                    alert(`${focus.textContent} is completed`);
                    clearInterval(timerInterval);
                    let minVal;
                    let secVal;
                    if (focus.textContent === 'work session') {
                        minVal = '25';
                        secVal = '00';
                    }
                    if (focus.textContent === 'deep work') {
                        minVal = '55';
                        secVal = '00';
                    }
                    if (focus.textContent === 'break') {
                        minVal = '05';
                        secVal = '00';
                    }
                    minuteSpan.textContent = minVal;
                    secondSpan.textContent = secVal;
                    return;
                }
                if (seconds === 0) {
                    seconds = 59
                    minutes--
                }
                seconds--;
                secondSpan.textContent = seconds < 10 ? '0' + seconds : seconds;
                minuteSpan.textContent = minutes < 10 ? '0' + minutes : minutes;
            }, 1000);
        } else {
            runningTimer()
        }
    } else runningTimer()
})

timerValue.addEventListener("click", (e) => {
    if (e.target.value === 'deep work') {
        clearInterval(timerInterval)
        minuteSpan.textContent = '55'
        secondSpan.textContent = '00';
        focus.textContent = 'deep work'
    } else if (e.target.value === 'work session') {
        clearInterval(timerInterval)
        minuteSpan.textContent = '25'
        secondSpan.textContent = '00';
        focus.textContent = 'work session'
    } else if (e.target.value === 'break') {
        clearInterval(timerInterval)
        minuteSpan.textContent = '05'
        secondSpan.textContent = '00';
        focus.textContent = 'break'
    }
})

pause.addEventListener('click', (e) => {
    isPause = true;
    pauseSession = focus.textContent
    clearInterval(timerInterval)
})

reset.addEventListener('click', (e) => {
    isPause = false
    clearInterval(timerInterval)
    let resetSession = focus.textContent
    if (resetSession === 'work session') {
        minuteSpan.textContent = '25'
        secondSpan.textContent = '00'
    } else if (resetSession === 'deep work') {
        minuteSpan.textContent = '55'
        secondSpan.textContent = '00'
    } else if (resetSession === 'break') {
        minuteSpan.textContent = '05'
        secondSpan.textContent = '00'
    }
})

function runningTimer() {
    if (focus.textContent === "work session") {
        minutes = 24;
        seconds = 59;
        minuteSpan.textContent = minutes;
        secondSpan.textContent = seconds;
        innerPartOfTimer()
    } else if (focus.textContent === "deep work") {
        minutes = 54;
        seconds = 59;
        minuteSpan.textContent = minutes;
        secondSpan.textContent = seconds;
        innerPartOfTimer()
    } else if (focus.textContent === "break") {
        minutes = 4;
        seconds = 59;
        minuteSpan.textContent = minutes;
        secondSpan.textContent = seconds;
        innerPartOfTimer()
    }
}

function innerPartOfTimer() {
    timerInterval = setInterval(() => {
        if (seconds === 0 && minutes === 0) {
            alert(`${focus.textContent} is completed`);
            clearInterval(timerInterval);
            let minVal;
            let secVal;
            if (focus.textContent === 'work session') {
                minVal = '25';
                secVal = '00';
            }
            if (focus.textContent === 'deep work') {
                minVal = '55';
                secVal = '00';
            }
            if (focus.textContent === 'break') {
                minVal = '05';
                secVal = '00';
            }
            minuteSpan.textContent = minVal;
            secondSpan.textContent = secVal;
            isPause = false;
            return;
        }
        if (seconds === 0) {
            seconds = 59
            minutes--
        }
        seconds--;
        secondSpan.textContent = seconds < 10 ? '0' + seconds : seconds;
        minuteSpan.textContent = minutes < 10 ? '0' + minutes : minutes;
    }, 1000);
}
const goalPlanner = document.querySelector('#goalplanner');
const goalAppMain = document.querySelector('.goalappmain');
const goalsToDashboard = document.querySelector('.goalstodashboard');

goalPlanner.addEventListener('click', () => {
    mainscreen.style.display = "none"
    goalAppMain.style.display = "flex"
})

goalsToDashboard.addEventListener('click', () => {
    goalAppMain.style.display = "none"
    mainscreen.style.display = "block"
})

const addGoalInput = document.querySelector('#addgoalinput');
const addGoalBtn = document.querySelector('.addgoalbtn');
const planContainer = document.querySelector('.plancontainer');
const numberOfPercentage = document.querySelector('.inner');
const completedGoalHtml = document.querySelector('.completedgoal');
const totalGoals = document.querySelector('.totalgoals');
const circle = document.querySelector(".circlebar");

let goalsArr = JSON.parse(localStorage.getItem('goals')) || [];

addGoalBtn.addEventListener('click', (e) => {
    let value = addGoalInput.value.trim()
    if (value === "") {
        alert("write goal first.");
        return
    }
    goalsArr.push({ value, isAccomplished: false });
    localStorage.setItem('goals', JSON.stringify(goalsArr));
    addGoalInput.value = ''
    showGoals()
    progressBar()
})

function showGoals() {
    if (goalsArr.length === 0) {
        showNoGoal()
        return
    }
    progressBar()
    planContainer.innerHTML = ""
    goalsArr.forEach((goal, index) => {
        planContainer.innerHTML += `
    <div class="goalplan">
              <div class="plancontent ${goal.isAccomplished ? 'isacomplished' : ""}">
                <h3 class="planheading ">${goal.value}</h3>
              </div>
              <div class="planfeature">
                <img
                  width="24"
                  onClick='deletionOfGoal(${index})'
                  src="./icons8-waste-sorting-96.png"
                  id="deleteplan"
                  alt=""
                />
                <img
                  width="24"
                  src="./check-box.png"
                  alt=""
                  onClick='goalAccomplish(${index})'
                  id="goalcompleted"
                />
              </div>
            </div>`
    })
}
showGoals()
function showNoGoal() {
    if (goalsArr.length === 0) {
        planContainer.innerHTML = `<div class="nogoalhere">
              No Goal here!
            </div>`
    }
}
showNoGoal()
function deletionOfGoal(index) {
    goalsArr.find((elem, inx) => {
        if (inx === index) return elem
    })
    goalsArr.splice(index, 1);
    localStorage.removeItem('goals');
    localStorage.setItem('goals', JSON.stringify(goalsArr));
    showNoGoal()
    showGoals()
    progressBar()
}
function goalAccomplish(index) {
    let element = goalsArr.find((elem, inx) => {
        if (inx === index) return elem
    })
    goalsArr[index] = { value: element.value, isAccomplished: !element.isAccomplished }
    localStorage.removeItem('goals');
    localStorage.setItem('goals', JSON.stringify(goalsArr));
    showGoals()
    progressBar()
}

function progressBar() {
    let totalLength;
    let completedGoal = goalsArr.filter((goal) => {
        return goal.isAccomplished
    }, 0).length
    totalLength = goalsArr.length
    completedGoalHtml.textContent = completedGoal
    totalGoals.textContent = totalLength
    let percentage
    if (completedGoal === 0 && totalLength === 0) percentage = 0
    else percentage = ((completedGoal / totalLength) * 100)
    numberOfPercentage.textContent = Math.round(percentage) + '%'

    let wholeCircumference = 534.28571;
    let calculatedDashoffset = wholeCircumference - ((percentage / 100) * wholeCircumference)
    circle.style.strokeDasharray = wholeCircumference;
    circle.style.strokeDashoffset = calculatedDashoffset;
}
progressBar()

const plannerAppBtn = document.querySelector('#plannerApp');
const plannerAppMain = document.querySelector('.plannerappmain');
const plannerToDashboardBtn = document.querySelector('.plannertodashboard');
const clearAllPlan = document.querySelector('.clearallplan');

plannerAppBtn.addEventListener('click', () => {
    plannerAppMain.style.display = "flex"
    mainscreen.style.display = "none"
})
plannerToDashboardBtn.addEventListener('click', () => {
    plannerAppMain.style.display = "none"
    mainscreen.style.display = "block"
})

const plannerInputs = document.querySelectorAll('.plannerinput');

function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer)
        timer = setTimeout(() => {
            fn(...args)
        }, delay);
    }
}
const debounceRunner = debounce(savePlanner, 100)
plannerInputs.forEach((planinput) => {
    planinput.addEventListener('input', (planinput) => {
        debounceRunner(planinput)
    })
})
let inputsPlan = JSON.parse(localStorage.getItem('plans')) || []
function savePlanner(planinput) {
    let input = planinput.target;

    inputsPlan[Number(input.dataset.id) - 1] = {
        id: Number(input.dataset.id),
        plan: input.value
    }
    localStorage.setItem('plans', JSON.stringify(inputsPlan))
    showPlans()
}

function showPlans() {
    plannerInputs.forEach((input, idx) => {
        input.value = inputsPlan[idx]?.plan || ""
    })
}
showPlans()
clearAllPlan.addEventListener('click', () => {
    let answer = confirm("clear all plans?")
    if (answer) {
        localStorage.removeItem('plans')
        plannerInputs.forEach((input, idx) => {
            input.value = ""
        })
    }
})