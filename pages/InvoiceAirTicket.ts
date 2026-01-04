import { Page, Locator } from '@playwright/test';

export class AirTicketPage {
  readonly page: Page;
  readonly invoicesMenu: Locator;
  readonly airTicketMenu: Locator;
  readonly newAirTicketLink: Locator;

  constructor(page : Page) {
    this.page = page;
    this.invoicesMenu = page.getByText('Invoices');
    this.airTicketMenu = page.getByText('Air Ticket', { exact: true });
    this.newAirTicketLink = page.getByRole('link', { name: 'New Air Ticket' });
  }

  async goto() {
    await this.page.goto('https://iata-double-entry.trabill.biz/');
  }

  async openNewAirTicket() {
    await this.invoicesMenu.click();
    await this.airTicketMenu.click();
    await this.newAirTicketLink.click();
  }
}
