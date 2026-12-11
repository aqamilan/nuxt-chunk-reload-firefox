// The chunk error is reported as an uncaught rejection - it's what the test is about, not a failure
Cypress.on('uncaught:exception', () => false);

it('a full-page navigation started while a route chunk is loading lands on its own URL', () => {
  let isChunkDelayed = false;

  // Stands in for network throttling: once the start page is loaded, every JS chunk takes 3s,
  // so /target's chunk is still in flight when the full-page navigation to /other starts
  cy.intercept({ method: 'GET', pathname: /^\/_nuxt\/.*\.js$/ }, (req) => {
    if (isChunkDelayed) {
      req.on('response', (res) => { res.setDelay(3000); });
    }
  });

  cy.visit('/');
  cy.contains('p', 'ready');

  cy.then(() => { isChunkDelayed = true; });

  cy.contains('button', 'Go').click();

  // Long enough for the navigation to /other and any reload that follows it
  cy.wait(8000);

  cy.location('pathname').then((pathname) => cy.log(`ended on ${pathname}`));
  cy.location('pathname').should('eq', '/other');
});
