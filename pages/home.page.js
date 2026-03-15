

export class HomePage{

    constructor(page){
        this.page = page;

        // Locators //
        this.createMenuButton = page.getByTestId('header-create-menu-button');
        this.createBoardButton = page.getByTestId('create-board-tile');
        this.boardTitleInput = page.getByTestId('create-board-title-input');
        //this.boardTitleInput = page.getByPlaceholder(/add board title/i); input[data-testid='create-board-title-input']
        this.confirmCreateBoardButton = page.getByRole('button', { name: /^create$/i });
    }

    // Navigation //

    async gotoDashboard(){
        await this.page.goto('/');
    }

    // Board creation flow //

    async openCreateBoardModal(){
        await this.createMenuButton.click();
        await this.createBoardButton.click();
    }

    async enterBoardName(boardName){
        await this.boardTitleInput.fill(boardName);
    }

    async submitCreateBoard(){
        await this.confirmCreateBoardButton.click()
    }

    
    // Create board

    async createBoard(boardName){
        await this.openCreateBoardModal();
        await this.enterBoardName(boardName);
        await this.submitCreateBoard();
    }



    /* This section is for when we create the board, we intercept the api response and grab useful information from the board, like id, name, shortlink ... */
    async createBoardAndCaptureData(boardName){

        // Listener for response (waitForResponse)
        const createBoardResponsePromise = this.page.waitForResponse((response) => {
            return (
                response.url().includes('/1/boards') &&
                response.request().method() === 'POST'
            );
        });

        // Trigger of the network call to create board
        await this.createBoard(boardName);


        // Catching the response from creating a board.
        const createBoardResponse = await createBoardResponsePromise;

        // Converting the response to json obj.
        const boardData = await createBoardResponse.json();

        // Returning usefull information about hte board for cleanup and navigation.
        return {
            id: boardData.id,
            name: boardData.name,
            url: boardData.url,
            shortUrl: boardData.shortUrl ?? null, // Optional chaining in case shortUrl is not present in the response.
            raw: boardData,
        };
    }

    boardTile(boardName){
        return this.page.getByText(boardName, {exact: true});
    }


    // Assertions
    
    async expectHomeLoaded(){
        await expect(this.page).toHaveUrl(/trello\.com|\$/);
    }

    async expectBoardVisible(boardName){
        await expect(this.boardTile(boardName)).toBeVisible();
    }



}