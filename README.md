# Test Automation training from jaktestowac.pl

## Links

- course https://jaktestowac.pl/course/playwright-wprowadzenie/
- test site https://demo-bank.vercel.app/
- repo https://github.com/jaktestowac/playwright_automatyzacja_wprowadzenie/

## Commands cheatsheet

- record tests for given site  
  `npx playwright codegen https://demo-bank.vercel.app/`
- run tests without browser GUI  
  `npx playwright test`
- run tests with browser GUI  
  `npx playwright test --headed`
- view report  
  `npx playwright show-report`
- check playwright version  
  `npm outdated @playwright/test`
- update playwright
  `npm i @playwright/test`
- update browsers
  `npx playwright install`

## Playwright Config modifications

- config file `playwright.config.ts`

## Visual Studio Code

- test must have name schema `xxx.spec.ts`

## Playwright

- .blur - leave to field focus
- test.only()... - way to invoke single test
