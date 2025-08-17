const ft_inp = document.getElementById("ft-input");
const in_inp = document.getElementById("in-input");
const cm_inp = document.getElementById("cm-input");


function set_cm(a) {
    var a = (parseFloat(a) * 30.48).toFixed(2)
    cm_inp.value = a
    in_inp.value = ""
}

function set_cm_in(a) {
    cm_inp.value = calculate_newCm(ft_inp.value, a)
}

function set_ft_in(a) {
    if (a == "") {
        ft_inp.value = ""
        in_inp.value = ""
    }
    else{
        ft_inp.value = calculate_ft(a)
        in_inp.value = calculate_in(a)
    }
}

// this calculate feet from cm
function calculate_ft(a) {
    const totalFeet = a * 0.0328084; 
    const feet = Math.floor(totalFeet); 
    const inches = ((totalFeet - feet) * 12).toFixed(2); 
    return feet
}

// this calculates inches from cm
function calculate_in(a) {
    const totalFeet = a * 0.0328084; 
    const feet = Math.floor(totalFeet); 
    const inches = ((totalFeet - feet) * 12).toFixed(2); 
    return inches
}

// this calculates the new cm value after inches has been typed in
function calculate_newCm(a, b) {
    var result = 0.0
    const f_a = parseFloat(a) * 30.48
    const f_b = parseFloat(b) * 2.54
    if (in_inp.value == "") {
        result = f_a
    }
    else {
        result = (f_a + f_b).toFixed(2)
    }

    return result
}
