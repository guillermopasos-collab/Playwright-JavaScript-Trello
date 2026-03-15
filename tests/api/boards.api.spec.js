import { test, expect } from '../../fixtures/test';
import { DataFactory } from '../../utils/data.factory';
import { ENV } from '../../utils/env';


test.describe('@api @boards Trello Boards API', () => {
    
    test('@smoke User can create a new board', async ({ trelloClient, cleanupRegistry }) => {
        const boardName = DataFactory.boardName('api-test');
        const boardData = await trelloClient.createBoard(boardName);
  
        cleanupRegistry.addBoard(boardData.id);
        expect(boardData.id).toBeTruthy();
        expect(boardData.name).toBe(boardName);
        expect(boardData.url).toContain('/b/');
        expect(boardData.shortUrl).toContain('/b/');
    });


    test('@regression User can get a created board', async ({ trelloClient, cleanupRegistry }) => {
        const boardName = DataFactory.boardName('api-test');
        const boardData = await trelloClient.createBoard(boardName);
        cleanupRegistry.addBoard(boardData.id);
        const getBoardData = await trelloClient.getBoard(boardData.id);
        expect(getBoardData.id).toBe(boardData.id);
        expect(getBoardData.name).toBe(boardName);
        expect(getBoardData.url).toContain('/b/');
    });


    test('@regression User can update an existing board', async ({ trelloClient, cleanupRegistry }) => {
        const boardName = DataFactory.boardName('api-test');
        const boardData = await trelloClient.createBoard(boardName);
        cleanupRegistry.addBoard(boardData.id);
        const updatedBoardName = `${boardName} - Updated`;
        const updatedBoardData = await trelloClient.updateBoard(boardData.id, updatedBoardName);
        const getBoardData = await trelloClient.getBoard(updatedBoardData.id);
        expect(getBoardData.id).toBe(boardData.id);
        expect(getBoardData.name).toBe(updatedBoardName);
        expect(getBoardData.url).toContain('/b/');
    });

    test('@regression User can create a list inside a board', async ({ trelloClient, cleanupRegistry }) => {
        const boardName = DataFactory.boardName('api-test');
        const boardData = await trelloClient.createBoard(boardName);
        cleanupRegistry.addBoard(boardData.id);
        const listName = DataFactory.listName('api-test');
        const listData = await trelloClient.createList(boardData.id, listName);
        expect(listData.id).toBeTruthy();
        expect(listData.name).toBe(listName);
        expect(listData.idBoard).toBe(boardData.id);
    });

    test('User can create a card inside a list', async ({ trelloClient, cleanupRegistry }) => {
        const boardName = DataFactory.boardName('api-test');
        const boardData = await trelloClient.createBoard(boardName);
        cleanupRegistry.addBoard(boardData.id);
        const listName = DataFactory.listName('api-test');
        const listData = await trelloClient.createList(boardData.id, listName);
        const cardName = DataFactory.cardName('api-test');
        const cardData = await trelloClient.createCard(listData.id, cardName);
        expect(cardData.id).toBeTruthy();
        expect(cardData.name).toBe(cardName);
        expect(cardData.idList).toBe(listData.id);
    });

    test('debug env', async () => {
        console.log('ENV NAME:', ENV.envName);
        console.log('BASE URL:', ENV.baseUrl);
        console.log('API URL:', ENV.trelloApiUrl);
        console.log('API KEY:', ENV.trelloApiKey);
    });



});