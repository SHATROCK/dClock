

    function updateClock() {
      const now = new Date();

      let hours = now.getHours();
      let minutes = now.getMinutes();
      let seconds = now.getSeconds();

      let day = now.getDate();
      let month = now.getMonth() + 1;
      let year = now.getFullYear();

      // Add 0 before single digit
      hours = hours < 10 ? "0" + hours : hours;
      minutes = minutes < 10 ? "0" + minutes : minutes;
      seconds = seconds < 10 ? "0" + seconds : seconds;

      day = day < 10 ? "0" + day : day;
      month = month < 10 ? "0" + month : month;

      document.getElementById("time").innerText =
        hours + ":" + minutes + ":" + seconds;

      document.getElementById("date").innerText =
        day + " - " + month + " - " + year;
    }

    // run every 1 second
    setInterval(updateClock, 1000);

    // first time call
    updateClock();


