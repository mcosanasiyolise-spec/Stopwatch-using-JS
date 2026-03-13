window.onload = function () {
    var second = 00;
    var milliseconds = 00;
    var appendMillByIds("milliseconds");
    var appendSeconds = this.document.getElementById("seconds");
    var  buttonStart = this.document.getElementById("button-start")
    var buttonStop = this.document.getElementById("button-stop")
    var buttonReset = this.document.getElementById("button-reset");
    var Interval;

    buttonStart.onclick = function() {
        clearInterval(Interval);
        Interval = setInterval(startTimer, 10);
    }

    buttonStop.onclick = function() {
        clearInterval(Interval);
    }

    buttonReset.onclick =function() {
        clearInterval(Interval);
        milliseconds = "00";
        seconds = "00";
        appendMilliseconds.innerHtml milliseconds;
        appendSeconds.innerHTML = seconds;
    }
}
function startTimer() {
    milliseconds++;

    if (milliseconds <= 9) {
        appendMilliseconds.innerHTML = "0" + milliseconds;
    }
    if (milliseconds > 9) {
        appendMilliseconds,innerHTML = milliseconds;
    }
    if (milliseconds > 99) {
        seconds++;
        appendSecondsinnerHTML = seconds;
        milliseconds = 0;
        appendMilliseconds.innerHTML = "00";
    }
    if (seconds > 9) {
        appendSeconds.innerHTML = seconds;
    }
}