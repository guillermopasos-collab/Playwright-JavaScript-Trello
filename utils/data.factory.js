import { ENV } from "./env";

export class DataFactory{
    static uniqueSuffix(){
        return `${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    }

    static envPrefix(){
        return ENV.envName || 'local';
    }

    static boardName(prefix = 'board'){
        return `${this.envPrefix()}-${prefix}-${this.uniqueSuffix()}`;
    }

    static listName(prefix ='list'){
        return `${this.envPrefix()}-${prefix}-${this.uniqueSuffix()}`;
    }

    static cardName(prefix = 'card'){
        return `${this.envPrefix()}-${prefix}-${this.uniqueSuffix()}`
    }

    static board(prefix = 'board'){
        return {
            name: this.boardName(prefix),
        }
    }

    static list(prefix = 'list'){
        return {
            name: this.listName(prefix),
        }
    }

    static card(prefix = 'card'){
        return {
            name: this.cardName(prefix),
        }
    }
}