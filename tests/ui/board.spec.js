import { test, expect } from '../../fixtures/test';
import { HomePage } from '../../pages/home.page';
import { BoardPage } from '../../pages/board.page';
import { DataFactory } from '../../utils/data.factory';

test.describe('@board @ui Board management', () => {


    async function createBoardContext(page, cleanupRegistry){
        const homePage = new HomePage(page);
        const boardPage = new BoardPage(page);
        const boardName = DataFactory.boardName();
       // const boardName = `Test Board ${Date.now()}`;
        await homePage.gotoDashboard();

        const boardData = await homePage.createBoardAndCaptureData(boardName);
        cleanupRegistry.addBoard(boardData.id);
        await boardPage.expectBoardReady(boardName);

        return {
            boardPage,
            boardName,
            boardData
        }
    };

  
  test('@smoke User can create a board from UI', async ({ page, cleanupRegistry }) => {
    const { boardData, boardName } = await createBoardContext( page, cleanupRegistry );
    console.log(boardName);
    expect(boardData.id).toBeTruthy();
    expect(boardData.name).toBe(boardName);
    expect(boardData.url).toContain('/b/');
    expect(boardData.shortUrl).toContain('/b/');
  });


  test('@regression User can create a list inside of a board', async ({ page, cleanupRegistry }) => {
    const { boardPage } = await createBoardContext( page, cleanupRegistry );
    const listName = DataFactory.listName();
    await boardPage.createList(listName);
    await boardPage.expectListCreated(listName);

  });

  test('@regression User can create a card inside a list', async ({ page, cleanupRegistry }) => {
    const { boardPage } = await createBoardContext( page, cleanupRegistry );
    const listName = DataFactory.listName();
    const listData = await boardPage.createList(listName);
    await boardPage.expectListCreated(listName);
    expect(listData.id).toBeTruthy();
    const cardName = DataFactory.cardName();
    await boardPage.addCardToList(listName, cardName);
    await boardPage.expectCardCreated(listName, cardName);
   
  });


  test('@regression User can open a card details dialog', async ({ page, cleanupRegistry }) => {
    const { boardPage } = await createBoardContext( page, cleanupRegistry );
    const listName = DataFactory.listName();
    const cardName = DataFactory.cardName();
    await boardPage.createList(listName);
    await boardPage.expectListCreated(listName);
    await boardPage.addCardToList(listName, cardName);
    await boardPage.expectCardCreated(listName, cardName);
    await boardPage.openCardDetails(listName, cardName);
    await boardPage.expectCardDetailsOpen(cardName);
  });
});