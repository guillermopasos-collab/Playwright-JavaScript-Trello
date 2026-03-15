import { test, expect } from '../../fixtures/test.js';
import { BoardPage } from '../../pages/board.page.js';
import { HomePage } from '../../pages/home.page.js';
import { DataFactory } from '../../utils/data.factory.js';

test.describe('@hybrid @boards Boards Hybrid', () => {
  test('@smoke User can see in UI a board created by API', async ({ page, trelloClient, cleanupRegistry }) => {
    const boardPage = new BoardPage(page);

    const boardName = DataFactory.boardName('hybrid-api-board');
    const board = await trelloClient.createBoard(boardName);

    cleanupRegistry.addBoard(board.id);

    await boardPage.navigateToBoardByData(board);
    await boardPage.expectBoardReady(boardName);
  });

  test('@regression user can verify by API a board created in UI', async ({ page, trelloClient, cleanupRegistry }) => {
    const homePage = new HomePage(page);
    const boardPage = new BoardPage(page);

    const boardName = DataFactory.boardName('hybrid-ui-board');

    await homePage.gotoDashboard();

    const boardData = await homePage.createBoardAndCaptureData(boardName);
    cleanupRegistry.addBoard(boardData.id);

    await boardPage.expectBoardReady(boardName);

    const fetchedBoard = await trelloClient.getBoard(boardData.id);

    expect(fetchedBoard.id).toBe(boardData.id);
    expect(fetchedBoard.name).toBe(boardName);
    expect(fetchedBoard.url).toContain('/b/');
  });
});
