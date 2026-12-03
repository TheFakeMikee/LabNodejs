const ms = require("ms")      // Dichiaro la viariabile ms che è in un package

const durate = [500, 45000, 120000, 72000000, 1728000000]

console.log("-" * 20 + "Conversione durate" + 20 * "-")

durate.forEach((tempo) => {
    const formatoBreve = ms(tempo);
    const formatoEsteso = ms(tempo, {long:true});
    console.log(`${tempo} ms -> ${formatoBreve} (${formatoEsteso})`);
})