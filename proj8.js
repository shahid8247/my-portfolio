let state = 0;

function off() {
    document.querySelectorAll(".light").forEach(light => {
        light.style.background = "gray";
    });
}

function traffic() {
    off();
    
    if (state == 0) {
        g1.style.background = "green";
        r2.style.background = "red";
        r3.style.background = "red";
    }

    else if (state == 1) {
        y1.style.background = "yellow";
        r2.style.background = "red";
        r3.style.background = "red";
    }

    else if (state == 2) {
        r1.style.background = "red";
        g2.style.background = "green";
        r3.style.background = "red";
    }

    else if (state == 3) {
        r1.style.background = "red";
        y2.style.background = "yellow";
        r3.style.background = "red";
    }

    else if (state == 4) {
        r1.style.background = "red";
        r2.style.background = "red";
        g3.style.background = "green";
    }

    else if (state == 5) {
        r1.style.background = "red";
        r2.style.background = "red";
        y3.style.background = "yellow";
    }

    state = (state + 1) % 6;
}

traffic();

setInterval(traffic, 2000);