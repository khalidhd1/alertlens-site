# AlertLens website: what to fill in and how to publish

## 1. Replace the placeholders (marked with a dashed yellow outline in the browser)
- about.html: the four LinkedIn links (names and roles are already filled in).
- contact.html: the four LinkedIn links, and the contact form ID (see step 3).
- demo.html: your demo video (assets/demo.mp4), three screenshots (assets/screenshot-1.png to 3), the GitHub repository link.
- Search all files for `[` and `data-todo` to find every placeholder. Remove the `data-todo` attributes when done.

## 2. Check the claims
- Every number on features.html comes from the project's evaluation (invalid-ID rate 0% with retrieval vs 17% without; wrong-tactic 0% vs 50%; robustness 32/33; 206 tests; ATT&CK v19.2 with 697 current techniques). Keep them in step with the final report.
- Keep roadmap items labelled as planned. Do not describe attack detection or automatic response as available.

## 3. Contact form (free, no server needed)
- Create a free account at formspree.io, make a form that sends to info@alertlens.dev, copy its form ID.
- In contact.html replace YOUR_FORM_ID with the ID. Until then the form opens the visitor's email app addressed to info@alertlens.dev.

## 4. Publish on GitHub Pages
1. Create a public GitHub repository and upload the contents of this folder (index.html at the top level, with the CNAME file).
2. Repository Settings, then Pages: source = deploy from branch `main`, folder `/ (root)`.
3. Custom domain: `alertlens.dev`, Save. Tick "Enforce HTTPS" when it becomes available (the .dev domain requires HTTPS).
4. DNS at Namecheap (Advanced DNS): four A records for host @ pointing to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153, and a CNAME record for host www pointing to <your-github-username>.github.io. Delete Namecheap's parking-page and redirect records. Keep the mail (MX) records.
5. Test: https://alertlens.dev, send a test email to info@alertlens.dev and reply from the webmail.
