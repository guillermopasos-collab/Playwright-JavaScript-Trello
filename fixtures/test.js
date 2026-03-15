import { test as base, expect } from '@playwright/test';
import { TrelloClient } from '../api/trello.client.js';
import { CleanupRegistry } from '../utils/cleanup.registry.js';

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.addInitScript(() => {
      if (window.__jiraPopupBlockerInstalled) return;
      window.__jiraPopupBlockerInstalled = true;

      const removePopups = () => {
        document
          .querySelectorAll('[data-testid="ad-container"]')
          .forEach((el) => el.remove());
      };

      const installObserver = () => {
        if (!document.body) return;

        const observer = new MutationObserver(() => {
          removePopups();
        });

        observer.observe(document.body, {
          childList: true,
          subtree: true,
        });
      };

      window.addEventListener('DOMContentLoaded', () => {
        removePopups();
        installObserver();
      });
    });

    await use(page);
  },

  trelloClient: async ({ request }, use) => {
    const client = new TrelloClient(request);
    await use(client);
  },

  cleanupRegistry: async ({ trelloClient }, use) => {
    const registry = new CleanupRegistry(trelloClient);
    await use(registry);
    await registry.cleanup();
  },
});

export { expect };
