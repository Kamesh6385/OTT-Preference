let chart;

// Movie update
function updateHero(title, meta, desc, img) {
    document.getElementById("hTitle").innerText = title;
    document.getElementById("hMeta").innerText = meta;
    document.getElementById("hDesc").innerText = desc;
    document.getElementById("heroImg").src = img;

    updateDashboard(title);
}

// Chart update
function updateDashboard(movie) {

    let data;

    switch(movie){
        case "Bigil": data = [90,85,80]; break;
        case "Lubber Pandhu": data = [70,60,75]; break;
        case "Kudumbasthan": data = [85,90,88]; break;
        case "Maharaja": data = [95,88,92]; break;
        case "Vaazhai": data = [60,70,65]; break;
    }

    if(chart) chart.destroy();

    chart = new Chart(document.getElementById("performanceChart"), {
        type: 'bar',
        data: {
            labels: ['Urban','Semi-Urban','Rural'],
            datasets: [{
                label: 'Performance',
                data: data,
                backgroundColor: ['red','orange','green']
            }]
        },
        options: {
            plugins: {
                legend: { labels: { color: "white" } }
            },
            scales: {
                x: { ticks: { color: "white" } },
                y: { ticks: { color: "white" } }
            }
        }
    });
}

// Initial load
updateDashboard("Bigil");