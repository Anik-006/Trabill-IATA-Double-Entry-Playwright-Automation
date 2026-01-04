import { test } from '@playwright/test';
import { AirTicketPage } from '../pages/InvoiceAirTicket.ts';

test('Test -2', async ({ page }) => {
  const airTicketPage = new AirTicketPage(page);

  await airTicketPage.goto();
  await airTicketPage.openNewAirTicket();
});
