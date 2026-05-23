import fs from 'fs';
import {yarg} from './config/plugins/args.plugin.ts';

let outputMessage = '';
const base = yarg.b;
const outputPath = 'output';

const headerMessage = `
============================
        Table de ${base}
============================\n
`;

for (let x = 0; x <= yarg.l; x++) {
    outputMessage += `${base} x ${x} = ${base*x}\n`;
}

outputMessage = headerMessage + outputMessage;

fs.mkdirSync(outputPath,{recursive:true});

fs.writeFileSync(`${outputPath}/tabla-${base}.txt`,outputMessage);
if (yarg.s){
    console.log(outputMessage)
}

console.log('File created!');