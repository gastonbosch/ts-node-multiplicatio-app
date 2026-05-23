import fs from 'fs';

export interface saveFilesUseCase{
    execute: (options: Options) =>boolean;
}

export interface Options{
    fileContent: string;
    destinatios: string;
    fileNme: string;
}

export class SaveFile implements saveFilesUseCase{
    constructor(){

    }

    execute({fileContent,destinatios,fileNme}: Options){

        try {
            fs.mkdirSync(destinatios,{recursive:true});
            fs.writeFileSync(`${destinatios}/${fileNme}.txt`,fileContent);   
            //console.log('File Created');
            return true;         
        } catch (error) {
            return false;
        }

    }
}