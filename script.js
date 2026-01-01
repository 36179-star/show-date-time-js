// function showDateTime() {
//     var currentDate = new Date();   // Create Date object

//     document.getElementById("output").innerHTML =
//         "Current Date & Time: " + currentDate;
// }


function showDateTime() {
    var now = new Date();

    var date = now.toDateString();
    var time = now.toLocaleTimeString();

    document.getElementById("output").innerHTML =
        "Date: " + date + "<br>Time: " + time;
}
