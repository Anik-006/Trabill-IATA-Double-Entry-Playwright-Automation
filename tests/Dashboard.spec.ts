import {test, expect} from '@playwright/test';
import { Dashboard } from '../pages/Dashboard';

test('Test -1 ', async ({page}) =>{
    const dashboard = new Dashboard(page);
    await dashboard.goto();

})