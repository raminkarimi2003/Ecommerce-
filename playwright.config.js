// @ts-check
const { defineConfig }=require('@playwright/test');
const { report } = require('process');


/**
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports=defineConfig({
  testDir: './tests',
  timeout:40000,  // time out for test element
  expect:{
    timeout:40000,  //timeout for assertion
  },
  
  reporter: 'html',
 
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
   browserName: 'chromium',  // Launch google chrome browser 
   screenshot:'only-on-failure',
   trace: 'on',
  screenshotOptions: {
    threshold: 0.2,  // ← This only applies to toHaveScreenshot()
    maxDiffPixels: 5000,
    animations:'disabled'
  }
  },


});
