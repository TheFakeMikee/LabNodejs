import figlet from 'figlet';
import chalk from 'chalk';

chalk.level = 1;

figlet('Chill Mode ON', {
    font: 'Slant',
}, function(err, data) {
    if (err) {
        console.error(err);
        return;
    }

    // Colora ogni singola riga generata da figlet
    const coloredData = data.split('\n').map(line => chalk.cyan(line)).join('\n');
    
    console.log(coloredData);
    console.log(chalk.green('\n✨ Prenditi una pausa e goditi il momento! ✨'));
});