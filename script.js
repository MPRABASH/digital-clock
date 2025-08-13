var monthslist = [
     "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
]
var dates = document.querySelector(".date-d");
var months = document.querySelector(".month-d");
var hours = document.querySelector(".hour-d");
var minutes = document.querySelector(".minute-d");
var seconds = document.querySelector(".sec-d")

function cloak(){
    var today = new Date();
    var dateEl = today.getDate();
    var monthEl = today.getMonth();
    var hoursEl = today.getHours();
    var minuteEl = today.getMinutes();
    var secondEl = today.getSeconds();
    period= "AM"
    if(hoursEl>12){
      hoursEl=hoursEl-12
      period="PM"
    }
    if(hoursEl<10){
      hoursEl="0"+hoursEl
    }
    if(minuteEl<10){
      minuteEl="0"+minuteEl
    }
    if(secondEl<10){
      secondEl="0"+secondEl
    }
    dates.innerHTML=dateEl ;
    months.innerHTML=monthslist[monthEl];
    hours.innerHTML=hoursEl + " :";
    minutes.innerHTML=minuteEl +" :";
    seconds.innerHTML=secondEl + " " +period;

setTimeout(cloak,1000)
}
cloak();