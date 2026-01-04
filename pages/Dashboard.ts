import {Page, Locator} from '@playwright/test';

export class Dashboard{
    readonly page : Page;
   // readonly dashboardLink : Locator;

    constructor(page : Page){
        this.page = page;

    }
    async goto(){
        await this.page.goto('https://iata-double-entry.trabill.biz/');
    }

}
