function toggleMineralAdmixture() {
    madSelect = document.getElementById('min');
    iccInput = document.getElementById('min_red');
    mcpInput = document.getElementById('min_cont');
    min_sgInput = document.getElementById("min_sg")
    if (madSelect.value === '-') {
        iccInput.disabled = true;
        mcpInput.disabled = true;
        min_sgInput.disabled = true;
        iccInput.value = '';
        mcpInput.value = '';
        min_sgInput.value = '';
        iccInput.placeholder = 'Disabled - No mineral admixture';
        mcpInput.placeholder = 'Disabled - No mineral admixture';
        min_sgInput.placeholder = 'Disabled - No mineral admixture';
    } else {
        iccInput.disabled = false;
        mcpInput.disabled = false;
        min_sgInput.disabled = false;
        iccInput.placeholder = '';
        mcpInput.placeholder = '';
        min_sgInput.placeholder = '';
    }
}
function toggleChemicalAdmixture() {
    cadSelect = document.getElementById('chem');
    cccInput = document.getElementById('chem_red');
    cpcInput = document.getElementById('chem_cont');
    chem_sgInput = document.getElementById("chem_sg");
    if (cadSelect.value === '-') {
        cccInput.disabled = true;
        cpcInput.disabled = true;
        chem_sgInput.disabled = true;
        cccInput.value = '';
        cpcInput.value = '';
        chem_sgInput.value = '';
        cccInput.placeholder = 'Disabled - No chemical admixture';
        cpcInput.placeholder = 'Disabled - No chemical admixture';
        chem_sgInput.placeholder = 'Disabled - No chemical admixture';
    } else {
        cccInput.disabled = false;
        cpcInput.disabled = false;
        chem_sgInput.disabled = false;
        cccInput.placeholder = '';
        cpcInput.placeholder = '';
        chem_sgInput.placeholder = "";
    }
}
document.addEventListener('DOMContentLoaded', function () {
    toggleMineralAdmixture();
    toggleChemicalAdmixture();
});
document.addEventListener('DOMContentLoaded', function () {
    toggleMineralAdmixture();
});
document.addEventListener('DOMContentLoaded', function () {
    toggleButton = document.getElementById('wc-toggle');
    inputContainer = document.getElementById('wc-input-container');
    wcInput = document.getElementById('wc');
    toggleButton.addEventListener('click', function () {
        toggleButton.style.display = 'none';
        inputContainer.style.display = 'block';
        setTimeout(() => {
            wcInput.focus();
        }, 100);
    });
    wcInput.addEventListener('blur', function () {
        if (!wcInput.value.trim()) {
            inputContainer.style.display = 'none';
            toggleButton.style.display = 'block';
        }
    });
    wcInput.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !wcInput.value.trim()) {
            inputContainer.style.display = 'none';
            toggleButton.style.display = 'block';
        }
    });
});
function handleEnterKey(event) {
    if (event.key === 'Enter') {
        event.preventDefault();
        calculateMixDesign();
    }
}
function initializeEnterKey() {
    inputFields = document.querySelectorAll('input[type="text"]');

    inputFields.forEach(field => {
        field.addEventListener('keypress', handleEnterKey);
    });
}
function interpolate(x_arr, y_arr, x) {
    for (let i = 0; i < x_arr.length - 1; i++) {
        if (x >= x_arr[i] && x <= x_arr[i + 1]) {
            x0 = x_arr[i], x1 = x_arr[i + 1];
            y0 = y_arr[i], y1 = y_arr[i + 1];
            return y0 + (x - x0) * (y1 - y0) / (x1 - x0);
        }
    }
    if (x < x_arr[0]) {
        return y_arr[0] + (x - x_arr[0]) * (y_arr[1] - y_arr[0]) / (x_arr[1] - x_arr[0]);
    } else {
        return y_arr[y_arr.length - 1] + (x - x_arr[x_arr.length - 1]) *
            (y_arr[y_arr.length - 1] - y_arr[y_arr.length - 2]) /
            (x_arr[x_arr.length - 1] - x_arr[x_arr.length - 2]);
    }
}
document.addEventListener('DOMContentLoaded', initializeEnterKey);
function calculateMixDesign() {
    cement_grade = document.getElementById('s_c_grade').value;
    concrete_grade = document.getElementById('s_conc_grade').value;
    MSA = document.getElementById('s_msa').value;
    exposure = document.getElementById('s_exp').value;
    zone = document.getElementById('s_z_s').value;
    slump = document.getElementById('slump').value;
    cement_sg = document.getElementById('cement_sg').value;
    CA_sg = document.getElementById('ca_sg').value;
    FA_sg = document.getElementById('fa_sg').value;
    CA_wa = document.getElementById('ca_wa').value;
    FA_wa = document.getElementById('fa_wa').value;
    agg = document.getElementById('agg').value;
    maximum_wc = document.getElementById('wc').value;
    min = document.getElementById('min').value;
    chem = document.getElementById('chem').value;
    placing = document.getElementById('placing').value;
    min_red = document.getElementById('min_red').value;
    min_cont = document.getElementById('min_cont').value;
    chem_red = document.getElementById('chem_red').value;
    chem_cont = document.getElementById('chem_cont').value;
    fa_mc = document.getElementById("fa_mc").value;
    ca_mc = document.getElementById("ca_mc").value;
    min_sg = document.getElementById("min_sg").value;
    chem_sg = document.getElementById("chem_sg").value;
    requiredFields = [cement_grade, concrete_grade, MSA, exposure, zone,
        CA_sg, FA_sg, CA_wa, FA_wa, slump, cement_sg, agg, placing, chem, min, placing];

    if (requiredFields.some(field => !field)) {
        showError("Enter all required values");
        return;
    }
    try {
        concrete_grade = parseInt(concrete_grade);
        cement_grade = parseInt(cement_grade);
        CA_sg = parseFloat(CA_sg);
        FA_sg = parseFloat(FA_sg);
        CA_wa = parseFloat(CA_wa) * 0.01;
        FA_wa = parseFloat(FA_wa) * 0.01;
        cement_sg = parseFloat(cement_sg);
        MSA = parseInt(MSA);
        slump = parseInt(slump);
        zone = parseInt(zone);
        min_red = parseFloat(min_red) || 0;
        min_cont = parseFloat(min_cont) || 0;
        chem_red = parseFloat(chem_red) || 0;
        chem_cont = parseFloat(chem_cont) || 0;
        let results;
        fixed_wc_float = parseFloat(maximum_wc);
        results = processing(
            cement_grade, concrete_grade, MSA, exposure, zone, cement_sg, CA_sg, FA_sg, CA_wa, FA_wa,
            agg, maximum_wc, min, chem, placing, min_red, min_cont, chem_red, chem_cont,
            fa_mc, ca_mc, min_sg, chem_sg
        );
        displayResults(results);
        hideError();
    } catch (error) {
        showError("Wrong input domain: " + error.message);
    }
}
function processing(
    cement_grade, concrete_grade, MSA, exposure, zone, cement_sg, CA_sg, FA_sg, CA_wa, FA_wa,
    agg, maximum_wc, min, chem, placing, min_red, min_cont, chem_red, chem_cont,
    fa_mc, ca_mc, min_sg, chem_sg
) {
    let X, S;
    if ([10, 15].includes(concrete_grade)) {
        X = 5.0; S = 3.5;
    } else if ([20, 25].includes(concrete_grade)) {
        X = 5.5; S = 4.0;
    } else if ([30, 35, 40, 45, 50, 55, 60].includes(concrete_grade)) {
        X = 6.5; S = 5.0;
    } else if (concrete_grade > 65) {
        X = 8.0; S = 6.0;
    }
    Target_Mean_Strength = Math.max(concrete_grade + X, concrete_grade + 1.65 * S);
    let wc1, min_cement_content;
    switch (exposure) {
        case 'mild': wc1 = 0.55, min_cement_content = 300; break;
        case 'moderate': wc1 = 0.5, min_cement_content = 300; break;
        case 'severe': wc1 = 0.45, min_cement_content = 320; break;
        case 'very severe': wc1 = 0.45, min_cement_content = 340; break;
        case 'extreme': wc1 = 0.40, min_cement_content = 360; break;
    }
    let Graph;
    if (cement_grade === 33) Graph = 1;
    else if (cement_grade === 43) Graph = 2;
    else if (cement_grade === 53) Graph = 3;
    water_cement_content_arr = [0.65, 0.6, 0.55, 0.5, 0.45, 0.4, 0.35, 0.3, 0.25];
    strength_curve1 = [15, 17, 21, 25, 30, 37, 43, 50, 60];
    strength_curve2 = [19, 22, 25, 30, 35, 41, 48, 57, 65];
    strength_curve3 = [26, 28, 33, 37, 43, 49, 57, 65, 75];
    let wc2;
    if (Graph === 1) {
        wc2 = interpolate(strength_curve1, water_cement_content_arr, Target_Mean_Strength);
    } else if (Graph === 2) {
        wc2 = interpolate(strength_curve2, water_cement_content_arr, Target_Mean_Strength);
    } else {
        wc2 = interpolate(strength_curve3, water_cement_content_arr, Target_Mean_Strength);
    }
    console.log("wc1: " + wc1 + "wc2: " + wc2);
    w_c = Math.min(wc2, wc1);
    if (maximum_wc) {
        if (w_c > maximum_wc) {
            w_c = maximum_wc;
        }
    }
    w_c = w_c.toFixed(3);
    let Air_entrapped_vol, Water_Content;
    switch (MSA) {
        case 10: Air_entrapped_vol = 1.5; Water_Content = 208; break;
        case 20: Air_entrapped_vol = 1.0; Water_Content = 186; break;
        case 40: Air_entrapped_vol = 0.8; Water_Content = 165; break;
    }
    let Water_Content_red;
    switch (agg) {
        case "cag": Water_Content_red = -0; break;
        case "sag": Water_Content_red = -10; break;
        case "gr": Water_Content_red = -15; break;
        case "r-gr": Water_Content_red = -20; break;
        case "none": Water_Content_red = -0; break;
    }
    Water_Content += Water_Content_red;
    let Water_Content_red_1;
    Water_Content_red_1 = ((slump - 50) / 25) * 3;
    Water_Content *= (1 + Water_Content_red_1 / 100);
    console.log("@chem: " + Water_Content);
    if (!isNaN(chem_red) && chem_red !== '' && chem_red !== 0) {
        Water_Content *= (1 - chem_red / 100);
    }
    console.log("@chem: " + Water_Content);
    cement_content = Water_Content / w_c;
    if (cement_content > 450) {
        cement_content = 450;
    } else if (cement_content < min_cement_content) {
        cement_content = min_cement_content;
    }
    console.log("cement content @ min_max: " + cement_content);
    if (!isNaN(min_red) && min_red !== '' && min_red !== 0) {
        cement_content *= (1 + min_red / 100);
    }
    console.log("water content @last step: " + Water_Content);
    console.log("cement content: " + cement_content);
    w_c = Water_Content / cement_content;
    console.log("w c ratio: " + w_c);
    cement_content = cement_content.toFixed(3);
    let mineral_content = 0;
    if (!isNaN(min_cont) && min_cont !== '' && min_cont !== 0) {
        mineral_content = cement_content * min_cont / 100;
    }
    let chemical_content = 0;
    if (!isNaN(chem_cont) && chem_cont !== '' && chem_cont !== 0) {
        chemical_content = cement_content * chem_cont / 100;
    }
    cement = cement_content - mineral_content;
    let ca_ta;
    switch (MSA) {
        case 10:
            if (zone === 1) ca_ta = 0.48;
            else if (zone === 2) ca_ta = 0.5;
            else if (zone === 3) ca_ta = 0.52;
            else ca_ta = 0.54;
            break;
        case 20:
            if (zone === 1) ca_ta = 0.6;
            else if (zone === 2) ca_ta = 0.62;
            else if (zone === 3) ca_ta = 0.64;
            else ca_ta = 0.66;
            break;
        case 40:
            if (zone === 1) ca_ta = 0.69;
            else if (zone === 2) ca_ta = 0.71;
            else if (zone === 3) ca_ta = 0.72;
            else ca_ta = 0.73;
            break;
    }
    ca_ta_red = ((0.5 - w_c) / 5);
    ca_ta += ca_ta_red
    if (placing === "pumping") {
        ca_ta *= 0.9;
    }
    vol_concrete = 1;
    Air_entrapped_vol *= 0.01;
    v_cement = cement / (cement_sg * 1000);
    v_cement = v_cement.toFixed(3);
    v_min = (!isNaN(min_cont) && min_cont !== '' && min_cont !== 0 && !isNaN(min_sg))
        ? mineral_content / (min_sg * 1000)
        : 0;
    v_min = v_min.toFixed(3);
    v_chem = (!isNaN(chem_cont) && chem_cont !== '' && chem_cont !== 0 && !isNaN(chem_sg))
        ? chemical_content / (chem_sg * 1000)
        : 0;
    v_chem = v_chem.toFixed(3);
    v_water = Water_Content / 1000;
    v_water = v_water.toFixed(3);
    v_ta = vol_concrete - Air_entrapped_vol - v_cement - v_water - v_min - v_chem;
    v_ta = v_ta.toFixed(3);
    v_ca = v_ta * ca_ta;
    v_fa = v_ta * (1 - ca_ta);
    let ca_content = v_ca * CA_sg * 1000;
    let fa_content = v_fa * FA_sg * 1000;
    let ca_content_1 = 0, fa_content_1 = 0;
    let w_abs = 0;
    if ((!isNaN(fa_mc) && fa_mc !== '' && fa_mc !== 0) && (!isNaN(ca_mc) && ca_mc !== '' && ca_mc !== 0)) {
        ca_content_1 = ca_content * (1 + (ca_mc - CA_wa) / 100);
        fa_content_1 = fa_content * (1 + (fa_mc - FA_wa) / 100);
        extra_water = Math.abs(ca_content - ca_content_1) + Math.abs(fa_content - fa_content_1);
        console.log("extra water: " + extra_water);
        Water_Content -= extra_water;
        console.log(Water_Content);
    }
    else {
        ca_content_1 = ca_content / (1 + (CA_wa) / 100);
        fa_content_1 = fa_content / (1 + (FA_wa) / 100);
        extra_water = Math.abs(ca_content - ca_content_1) + Math.abs(fa_content - fa_content_1);
        Water_Content += extra_water;
    }
    cement = parseInt(cement) || 0;
    mineral_content = parseInt(mineral_content) || 0;
    Water_Content = parseInt(Water_Content) || 0;
    chemical_content = parseInt(chemical_content) || 0;
    ca_content_1 = parseInt(ca_content_1) || 0;
    fa_content_1 = parseInt(fa_content_1) || 0;
    total = cement + mineral_content + Water_Content + ca_content_1 + fa_content_1;
    return {
        cement_content: [cement, "kg/cum", "Cement content"],
        mineral_content: [mineral_content, "kg/cum", min],
        actual_coarse_aggregate_mass: [ca_content_1, "kg/cum", "Mass of coarse aggregate"],
        actual_fine_aggregate_content: [fa_content_1, "kg/cum", "Mass of fine aggregate"],
        chemical_content: [chemical_content, "kg/cum", chem],
        final_water_content: [Water_Content, "kg/cum", "Mass of water content"],
        total: total,
        cement_content_value: cement_content,
        water_cement_ratio: w_c.toFixed(2)
    };
}
function displayResults(results) {
    resultsBody = document.getElementById('results-body');
    resultsSection = document.getElementById('results-section');

    resultsBody.innerHTML = '';
    resultKeys = [
        'cement_content',
        'mineral_content',
        'actual_fine_aggregate_content',
        'actual_coarse_aggregate_mass',
        'chemical_content',
        'final_water_content'
    ];
    resultKeys.forEach(key => {
        result = results[key];
        row = document.createElement('tr');
        let bgColor, textColor;
        switch (key) {
            case 'cement_content':
                bgColor = '#6B7280';
                textColor = '#FFFFFF';
                break;
            case 'mineral_content':
                bgColor = '#8B7355';
                textColor = '#FFFFFF';
                break;
            case 'actual_fine_aggregate_content':
                bgColor = '#D7B38C';
                textColor = '#1F2937';
                break;
            case 'actual_coarse_aggregate_mass':
                bgColor = '#7A7A7A';
                textColor = '#FFFFFF';
                break;
            case 'chemical_content':
                bgColor = '#4F46E5';
                textColor = '#FFFFFF';
                break;
            case 'final_water_content':
                bgColor = '#0EA5E9';
                textColor = '#FFFFFF';
                break;
            default:
                bgColor = '#F8FAFC';
                textColor = '#1E293B';
        }
        row.style.backgroundColor = bgColor;
        row.style.color = textColor;
        row.style.fontWeight = 'bold';
        ratio = (result[0] / results.cement_content_value).toFixed(2);
        if (key != "final_water_content") {
            row.innerHTML = `
                <td>${result[2]}</td>
                <td>${result[0].toFixed(2)}</td>
                <td>${result[1]}</td>
                <td>${ratio}</td>
            `;
        }
        else {
            row.innerHTML = `
                <td>${result[2]}</td>
                <td>${result[0].toFixed(2)}</td>
                <td>${result[1]}</td>
                <td>Water Cementious Ratio: ${w_c.toFixed(2)}</td>
            `;
        }
        resultsBody.appendChild(row);
    });
    totalRow = document.createElement('tr');
    totalRow.innerHTML = `
        <td>Total weight of concrete Mix</td>
        <td>${results.total.toFixed(2)}</td>
        <td>kg/cum</td>
        <td>"-"</td>
    `;
    resultsBody.appendChild(totalRow);
    resultsSection.style.display = 'block';
    resultsSection.scrollIntoView({ behavior: 'smooth' });
}
function showError(message) {
    errorAlert = document.getElementById('error-alert');
    errorAlert.textContent = message;
    errorAlert.style.display = 'block';
}
function hideError() {
    errorAlert = document.getElementById('error-alert');
    errorAlert.style.display = 'none';
}
function printResults() {
    resultsBody = document.getElementById('results-body');
    if (!resultsBody.innerHTML) {
        alert('Please generate results first by clicking the Design button.');
        return;
    }
    resultsSection = document.getElementById('results-section');
    resultsSection.style.display = 'block';
    window.print();
}        