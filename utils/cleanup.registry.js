
export class CleanupRegistry{

    constructor(apliClient){
        this.apliClient = apliClient;
        this.boards = [];
    }

    addBoard(boardId){
        this.boards.push(boardId);
    }


    async cleanup(){
        for(const boardId of this.boards){
            try {
                await this.apliClient.deleteBoard(boardId);
                console.log(`Deleted board: ${boardId}`);
            }
            catch(error){
                console.warn(`Failed to delete board ${boardId}`, error.message);
            }
        }
        this.boards = [];
    }
}