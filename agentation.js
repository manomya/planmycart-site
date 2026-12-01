/*
  Agentation: click any element on the page, write a note, copy the
  structured markdown into an AI agent (selector + text included).

  The site has no build step, so React 18 and Agentation are loaded from
  esm.sh at runtime. Nothing here touches the page markup.

  Review switch:
    - on by default on localhost and every Vercel preview URL
    - off on the public domain; add ?annotate=on there to bring it back
      for a review pass
    - add ?annotate=off to any page to hide the toolbar
    - set ENABLED = false to remove it everywhere
*/
const ENABLED = true;
const PRODUCTION_HOSTS = ['planmycart.com', 'www.planmycart.com'];

(() => {
  if (!ENABLED) return;
  const annotate = new URLSearchParams(location.search).get('annotate');
  if (annotate === 'off') return;
  if (PRODUCTION_HOSTS.includes(location.hostname) && annotate !== 'on') return;
  if (window.__pmcAgentation) return;
  window.__pmcAgentation = true;

  const mount = document.createElement('div');
  mount.id = 'agentation-root';
  document.body.appendChild(mount);

  const REACT = '18.3.1';

  const load = Promise.all([
    import(`https://esm.sh/react@${REACT}`),
    import(`https://esm.sh/react-dom@${REACT}/client`),
    import(`https://esm.sh/agentation@3.1.2?deps=react@${REACT},react-dom@${REACT}`),
  ]);

  load
    .then(([React, ReactDOM, agentation]) => {
      const Agentation = agentation.Agentation || agentation.default;
      if (!Agentation) throw new Error('Agentation export missing');

      ReactDOM.createRoot(mount).render(
        React.createElement(Agentation, {
          appName: 'PlanMyCart website',
          copyFormat: 'markdown',
        })
      );
    })
    .catch((error) => {
      mount.remove();
      window.__pmcAgentation = false;
      console.warn('[agentation] could not load the review toolbar:', error);
    });
})();
