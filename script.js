let date = new Date();
let events = {};
const months = [
  "January","February","March","April",
  "May","June","July","August",
  "September","October","November","December"
];
function renderCalendar() {
  let year = date.getFullYear();
  let month = date.getMonth();
  document.getElementById("monthYear").textContent =
    months[month] + " " + year;
  let firstDay = new Date(year, month, 1).getDay();
  let totalDays = new Date(year, month + 1, 0).getDate();
  let datesBox = document.getElementById("dates");
  datesBox.innerHTML = "";
  let today = new Date();
  for (let i = 0; i < firstDay; i++) {
    datesBox.innerHTML += "<div class='empty'></div>";
  }
  for (let day = 1; day <= totalDays; day++) {
    let fullDate = year + "-" + month + "-" + day;
    let className = "";
    let text = day;
    if (
      day === today.getDate() &&
      month === today.getMonth() &&
      year === today.getFullYear()
    ) {
      className = "today";
    }
    if (events[fullDate]) {
      className = "event";
      text = day + "<br>" + events[fullDate];
    }
    datesBox.innerHTML +=
      "<div class='" + className +
      "' onclick=\"addEvent('" + fullDate + "')\">" +
      text +
      "</div>";
  }
}
function addEvent(fullDate) {
  let eventName = prompt("Enter Event");
  if (eventName != "" && eventName != null) {
    events[fullDate] = eventName;
    renderCalendar();
  }
}
function nextMonth() {
  date.setMonth(date.getMonth() + 1);
  renderCalendar();
}
function prevMonth() {
  date.setMonth(date.getMonth() - 1);
  renderCalendar();
}
renderCalendar();