import { ENV } from "../utils/env";

export class TrelloClient{

    constructor(request){
        this.request = request;
        this.baseUrl = ENV.trelloApiUrl;
    }

    async createBoard(boardName){
        const response = await this.request.post(
            `${this.baseUrl}/boards`,
            {
                params: {
                    key: ENV.trelloApiKey,
                    token: ENV.trelloApiToken,
                    name: boardName
                },     
            }
        );

        if(!response.ok()){
            throw new Error(`Failed to create board ${boardName}`)
        }

        return await response.json();
    }

    async updateBoard(boardId, updatedBoardName){
        const response = await this.request.put(
            `${this.baseUrl}/boards/${boardId}`,
            {
                params: {
                    key: ENV.trelloApiKey,
                    token: ENV.trelloApiToken,
                    name: updatedBoardName,
                },
                
            }
        );

        if(!response.ok()){
            throw new Error(`Failed to create board ${boardName}`)
        }

        return await response.json();
    }

    async getBoard(boardId){
        const response = await this.request.get(
            `${this.baseUrl}/boards/${boardId}`,
            {
                params: {
                    key: ENV.trelloApiKey,
                    token: ENV.trelloApiToken
                }
            }
        );

        if(!response.ok()){
            throw new Error(`Failed to get board ${boardId}`)
        }

        return await response.json();
    }

    async createList(boardId, listName){
        const response = await this.request.post(
            `${this.baseUrl}/lists`,
            {
                params: {
                    key: ENV.trelloApiKey,
                    token: ENV.trelloApiToken,
                    name: listName,
                    idBoard: boardId
                },
            }
        );

        if(!response.ok()){
            throw new Error(`Failed to create list ${listName}`)
        }

        return await response.json();
    }


    async createCard(listId, cardName){
        const response = await this.request.post(
            `${this.baseUrl}/cards`,
            {
                params: {
                    key: ENV.trelloApiKey,
                    token: ENV.trelloApiToken,
                    idList: listId,
                    name: cardName,
                },
               
                    
                
            }
        );

        if(!response.ok()){
            throw new Error(`Failed to create card ${cardName}`)
        }

        return await response.json();
    }


    

    async deleteBoard(boardId){
        const response = await this.request.delete(
            `${this.baseUrl}/boards/${boardId}`,
            {
                params: {
                    key: ENV.trelloApiKey,
                    token: ENV.trelloApiToken
                },
            }
        );


        if(!response.ok()){
            throw new Error(`Failed to delete board ${boardId}`)
        }
    }
}