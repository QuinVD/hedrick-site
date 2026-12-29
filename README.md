# hedrick-site

Staging build for the Hedrick revamp (Brief 2 v2). Staging only, not connected to hedrick.io.

- Platform: Cloudflare Pages, plain HTML and CSS.
- Colour: red #FC161C, matching the live site.
- Logo: img/hedrick-logo.png.
- Partner wording: Webflow Enterprise Partner.
- Staging is kept out of search engines (noindex and robots.txt). Remove both before go-live.
- Built from the approved Claude artifact ("Hedrick: updated website (draft)", version 1798575528-faeb). Single page: index.html with hash routes (#/services/<slug>, #/menu). _redirects sends /services/* to index.html and opens the matching service.
