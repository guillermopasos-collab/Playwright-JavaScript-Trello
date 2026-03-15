import { expect } from '@playwright/test';
import { BasePage } from './base.page';

export class BoardPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;

    // Board
    this.boardTitleLoc = page.getByTestId(/board-name-display/i);

    // Lists
    this.addAnotherListButton = page.locator('[data-testid="list-composer-button"]:visible').first();
    this.listNameInput = page.getByPlaceholder(/enter list name(?:…|\.\.\.)/i);
    this.confirmListButton = page.getByRole('button', { name: /^add list$/i }).first();

    // Card details
    this.cardDetail = page.getByTestId('card-back-name');
    this.cardDetailTitle = this.cardDetail.getByTestId('card-back-title-input');
  }

  async navigateToBoardByData(boardData) {
    if (!boardData?.url) {
      throw new Error('Board data must include a url property');
    }

    const boardPath = new URL(boardData.url).pathname;
    await this.page.goto(boardPath);
  }

  async navigateToBoard(boardPath) {
    await this.page.goto(boardPath);
  }

  async expectBoardLoaded() {
    await expect(this.page).toHaveURL(/\/b\//);
  }

  async expectBoardTitle(boardName) {
    await expect(this.boardTitleLoc).toHaveText(new RegExp(`^${boardName}$`));
  }

  async expectBoardReady(boardName) {
    await this.expectBoardLoaded();
    await this.expectBoardTitle(boardName);
  }

  listContainer(listName) {
    return this.page
      .locator('[data-testid="list"]')
      .filter({
        has: this.page.getByTestId('list-name').getByText(listName, { exact: true }),
      })
      .first();
  }

  cardInList(listName, cardName) {
    return this.listContainer(listName).getByText(cardName, { exact: true });
  }

  async createList(listName) {

    await expect(this.addAnotherListButton).toBeVisible();
    await this.addAnotherListButton.click();

    await expect(this.listNameInput).toBeVisible();
    await this.listNameInput.fill(listName);
    await expect(this.listNameInput).toHaveValue(listName);

    const createListResponsePromise = this.page.waitForResponse((response) => {
        return (
        response.url().includes('/1/lists') &&
        response.request().method() === 'POST'
        );
    });

    await expect(this.confirmListButton).toBeVisible();
    await this.confirmListButton.click();

    const createListResponse = await createListResponsePromise;
    const listData = await createListResponse.json();

    return {
        id: listData.id,
        name: listData.name,
        raw: listData,
    };
  }



  async expectListCreated(listName) {
    const list = this.listContainer(listName);
    await expect(list).toBeVisible();
  }

    async addCardToList(listName, cardName) {

    const list = this.listContainer(listName);
    await expect(list).toBeVisible();

    const addCardTrigger = list.getByRole('button', { name: /add a card/i });
    await expect(addCardTrigger).toBeVisible();
    await addCardTrigger.click();

    const cardTitleInput = list.getByTestId('list-card-composer-textarea');
    await expect(cardTitleInput).toBeVisible();
    await cardTitleInput.fill(cardName);
    await expect(cardTitleInput).toHaveValue(cardName);

    const createCardResponsePromise = this.page.waitForResponse((response) => {
        return (
        response.url().includes('/1/cards') &&
        response.request().method() === 'POST'
        );
    });

    const addCardButton = list.getByTestId('list-card-composer-add-card-button');
    await expect(addCardButton).toBeVisible();
    await addCardButton.click();

    const createCardResponse = await createCardResponsePromise;

    const responseBody = createCardResponse.ok()
        ? await createCardResponse.json()
        : await createCardResponse.text();

    return {
        ok: createCardResponse.ok(),
        status: createCardResponse.status(),
        requestBody: createCardResponse.request().postData(),
        responseBody,
    };
  }


  async expectCardCreated(listName, cardName) {
    const card = this.cardInList(listName, cardName);
    await expect(card).toBeVisible();
  }

  async openCardDetails(listName, cardName) {
    const card = this.cardInList(listName, cardName);
    await card.scrollIntoViewIfNeeded();
    await card.click({ force: true });
  }

  async expectCardDetailsOpen(cardName) {
    await this.cardDetail.waitFor({ state: 'visible' });
    await expect(this.cardDetail).toBeVisible();
    await expect(this.cardDetailTitle).toHaveValue(cardName);
  }
}
