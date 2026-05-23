import {yarg} from '../src/config/plugins/args.plugin.ts'
import { ServerApp } from './presentation/server-app.ts';

//console.log(yarg);

(async()=>{
    await main();
})();

async function main(){ 
    const {b:base, l:limit, s:showTable, n: nameFile, d:destinatiosFile} = yarg;
    ServerApp.run({base,limit,showTable,nameFile, destinatiosFile});
}