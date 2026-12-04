# Moving cstarai.org off the old platform (checklist, NOTHING done yet)

No DNS, registrar or hosting change happens without Chad's tap. This is the order when he says go.

1. **Verify where things live.** Registrar for cstarai.org, the current DNS host, and the current site host
   (the old page links to cstarai.netlify.app, so Netlify is likely, but confirm it).
2. **Export every DNS record first**, screenshot plus a text copy. The Zoho mail records are the ones that matter:
   MX (mx.zoho.com / mx2 / mx3), SPF TXT, DKIM TXT (zmail._domainkey or similar), DMARC TXT if present,
   and any Zoho verification TXT/CNAME.
3. **Pick the new host** (GitHub Pages from this repo, same as kevinweaverelectric, or a fresh Netlify site
   from this repo). Deploy to a preview URL first, and Chad reviews it there.
4. **Cut over only the web records** (apex A/ALIAS + www CNAME). Leave the MX/TXT mail records exactly as
   they are. If the DNS host itself changes, re-create every mail record byte for byte *before* switching
   nameservers.
5. **After cutover:** send a test email to chad@cstarai.org from outside and reply from it. Check HTTPS on the
   apex and www, check redirects, and take the old site down only after all of that passes.
