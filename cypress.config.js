const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://lojaebac.ebaconline.art.br",
    viewportWidth: 1366,
    viewportHeight: 768,
   setupNodeEvents(on, config) {
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.name === 'chrome') {
          launchOptions.args.push('--allow-insecure-localhost');
          launchOptions.args.push('--allow-running-insecure-content');
          launchOptions.args.push('--disable-web-security');
          launchOptions.args.push('--disable-site-isolation-trials');
        }
        return launchOptions;
      });

      return config;
    },
  },
});
