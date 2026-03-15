export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async blockJiraPopup() {
    await this.page.evaluate(() => {
      // Avoid installing twice
      if (window.__jiraPopupBlockerInstalled) return;
      window.__jiraPopupBlockerInstalled = true;

      const removePopups = () => {
        document
          .querySelectorAll('[data-testid="ad-container"]')
          .forEach((el) => el.remove());
      };

      // Remove any existing popup immediately
      removePopups();

      // Watch for future popups
      const observer = new MutationObserver(() => {
        removePopups();
      });

      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });
    });
  }
}
