// Display current time in milliseconds
const timeElement = document.getElementById("user-time");

function updateTime() {
  timeElement.textContent = Date.now();
}

// Initial render
updateTime();

/* // Optional: Update every second (not required but nice for visibility)
setInterval(updateTime, 1000); */
