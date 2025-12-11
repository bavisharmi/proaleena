function calculateMarks() {
    let dsa = parseInt(document.getElementById("dsa").value) || 0;
    let web = parseInt(document.getElementById("web").value) || 0;
    let iot = parseInt(document.getElementById("iot").value) || 0;
    let tamil = parseInt(document.getElementById("tamil").value) || 0;
    let english = parseInt(document.getElementById("english").value) || 0;

    let total = dsa + web + iot + tamil + english;
    let percentage = (total / 500) * 100;

    document.getElementById("total").innerHTML = "Total Marks: " + total + "/500";
    document.getElementById("percentage").innerHTML = "Percentage: " + percentage.toFixed(2) + "%";
}

