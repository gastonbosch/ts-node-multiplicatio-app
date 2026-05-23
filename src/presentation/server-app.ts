import { CreateTable } from "../domain/use-cases/create-table.use-case.ts";
import { SaveFile } from "../domain/use-cases/save-file.use-case.ts";

interface RunOptions{
    base:number;
    limit:number;
    showTable: boolean;
    nameFile: string,
    destinatiosFile: string
}

export class ServerApp{

    static run({base,limit,showTable,nameFile,destinatiosFile} : RunOptions){     
        const table = new CreateTable()
        .execute({base,limit});

        const wasCreated = new SaveFile().execute({fileContent : table,destinatios: destinatiosFile, fileNme: nameFile});
        if(showTable) console.log(table);

        (wasCreated) ? console.log('File Created') : console.log('File no Created');
    }

}