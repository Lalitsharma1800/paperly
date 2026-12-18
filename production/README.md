# Paperly
Deploy the contents of dist/ to a static HTTPS host. Keep index.html, paperly.js, paperly.css, logo.png and vendor/ together. Use a dedicated origin for the app. No backend, API keys or environment variables are needed.

## Build from source
Run npm run build with Node.js 18 or newer. Publish directory is dist. All client dependencies are included in src/vendor with license files. No install step is required. Edit src/ only, then rebuild. Replace logo.png and update the default fields and section definitions in src/paperly.js for another school.

## Privacy and storage
The school name and logo are public. The exam starts blank. One draft is stored per browser profile and origin. The hosted site cannot read the local HTML app's draft. Use separate browser profiles on shared computers. Anyone using the same browser profile can see the draft. Clearing site data deletes it. Pictures count towards browser storage limits. If Unsaved appears, download the PDF before closing and reduce picture sizes. PDF output is image-based. There is no login, server storage or sync.

## Check after deployment
Open the HTTPS URL. Add a question, a fraction and a picture. Refresh and verify the draft, then download and inspect the PDF.
