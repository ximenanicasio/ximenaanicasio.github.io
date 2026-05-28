function insertSymbol(symbol){

    const input = document.getElementById('integralInput');

    input.value += symbol;

    input.focus();
}

function setExample(example){

    document.getElementById('integralInput').value = example;
}

function clearAll(){

    document.getElementById('integralInput').value = '';

    document.getElementById('lowerLimit').value = '';

    document.getElementById('upperLimit').value = '';

    document.getElementById('steps').innerHTML = '';

    document.getElementById('result').innerHTML = '';
}

function detectMethod(expr){

    if(expr.includes('sin') || expr.includes('cos') || expr.includes('tan')){
        return 'Integral trigonométrica';
    }

    if(expr.includes('ln')){
        return 'Integral logarítmica';
    }

    if(expr.includes('e^')){
        return 'Integral exponencial';
    }

    if(expr.includes('*')){
        return 'Integración por partes o sustitución';
    }

    if(expr.includes('/')){
        return 'Fracciones parciales o sustitución';
    }

    return 'Integración algebraica directa';
}

function solveIntegral(){

    const expr = document.getElementById('integralInput').value.trim();

    const lower = document.getElementById('lowerLimit').value;

    const upper = document.getElementById('upperLimit').value;

    const steps = document.getElementById('steps');

    const result = document.getElementById('result');

    steps.innerHTML = '';

    result.innerHTML = '';

    if(expr === ''){

        alert('Ingresa una integral válida');

        return;
    }

    try{

        const method = detectMethod(expr);

        let stepHTML = '';

        stepHTML += `
        <div class="step">
            <strong>1. Método detectado:</strong><br>
            ${method}
        </div>`;

        stepHTML += `
        <div class="step">
            <strong>2. Integral ingresada:</strong><br>
            $$\\int ${expr} \\, dx$$
        </div>`;

        let integral;

        if(lower !== '' && upper !== ''){

            const antiderivative = nerdamer.integrate(expr,'x').toString();

            const upperEval = nerdamer(antiderivative,{x:upper}).evaluate().text();

            const lowerEval = nerdamer(antiderivative,{x:lower}).evaluate().text();

            integral = math.evaluate(`(${upperEval})-(${lowerEval})`);

            stepHTML += `
            <div class="step">
                <strong>3. Integral indefinida:</strong><br>
                $$${antiderivative} + C$$
            </div>`;

            stepHTML += `
            <div class="step">
                <strong>4. Evaluación con límites:</strong><br>
                $$F(${upper}) - F(${lower})$$
            </div>`;

            result.innerHTML = `
            <h3>Integral Definida</h3>
            <p>$$\\int_{${lower}}^{${upper}} ${expr} \\, dx = ${integral}$$</p>
            `;

        }else{

            integral = nerdamer.integrate(expr,'x').toString();

            stepHTML += `
            <div class="step">
                <strong>3. Desarrollo:</strong><br>
                Se aplica el método detectado automáticamente.
            </div>`;

            stepHTML += `
            <div class="step">
                <strong>4. Resultado simbólico:</strong><br>
                $$${integral} + C$$
            </div>`;

            result.innerHTML = `
            <h3>Integral Indefinida</h3>
            <p>$$\\int ${expr} \\, dx = ${integral} + C$$</p>
            `;
        }

        steps.innerHTML = stepHTML;

        MathJax.typesetPromise();

        saveHistory(expr);

    }catch(error){

        result.innerHTML = `
        <div class="step" style="border-left:5px solid red;">
            ❌ Error matemático detectado.<br><br>

            Verifica:

            <ul>
                <li>Paréntesis correctos</li>
                <li>Sintaxis válida</li>
                <li>Funciones reconocidas</li>
            </ul>
        </div>`;
    }
}

function saveHistory(expr){

    let history = JSON.parse(localStorage.getItem('integralHistory')) || [];

    history.unshift(expr);

    if(history.length > 10){

        history.pop();
    }

    localStorage.setItem('integralHistory', JSON.stringify(history));
}

window.onload = function(){

    console.log('Calculadora cargada correctamente');
};