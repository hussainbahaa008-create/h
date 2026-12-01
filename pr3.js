var button = document.getElementById("calculate");
button.onclick = function() {
    var sleep = Number(document.getElementById("sleep").value);
    var university = Number(document.getElementById("university").value);
    var study = Number(document.getElementById("study").value);
    var eating = Number(document.getElementById("eating").value);

    let total = sleep + university + study + eating;

    let free = 24 - total;

    if (total > 24) {
        document.getElementById("answer").innerHTML = "Invalid";
        document.getElementById("message").innerHTML = "No day is "+total+ " hours dummy 😁";
    }
    else {
        document.getElementById("answer").innerHTML = free + " Hours";
        if (free >= 6) { document.getElementById("message").innerHTML = "You have plenty of free time   😀 ";
        }
        else if (free > 0) { document.getElementById("message").innerHTML = "You have some time to relax! 😊";
        }
        else {
            document.getElementById("message").innerHTML = "You got no time 😥";
              }}};

              //The emoji's not working :c
