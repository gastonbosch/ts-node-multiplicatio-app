export interface CreateTableUseCase{
    execute: (option : CreateTableOpctions) => string;
}

export interface CreateTableOpctions{
    base: number;
    limit?: number;
}

export class CreateTable{

    constructor(){

    }

    execute({base, limit=10}:CreateTableOpctions){

        let outputMessage = '';

        for (let x = 0; x <= limit; x++) {
            outputMessage += `${base} x ${x} = ${base*x}\n`;
        }

        return outputMessage;
    }
}