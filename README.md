# MacroTrack Sports Edition

## Quick start
Extract ZIP. Open index.html in a browser for local use. For a stable URL, upload all files to a GitHub repository, then Settings > Pages > Deploy from a branch > main / root. Open the Pages URL. Local data is browser/origin specific; export JSON before moving devices or clearing storage.

## Optional Firebase
Create a Firebase project and web app. Enable Google under Authentication > Sign-in method. Add your GitHub Pages hostname to Authentication > Settings > Authorized domains. Create Firestore and publish the supplied firestore.rules (merge carefully if using an existing project). Replace `null` in cloud.js with your web app configuration object. Deploy again. Sign in in Settings. Upload local data or Load cloud data explicitly; this is manual whole-backup synchronization, not automatic merging or realtime sync. Back up before switching accounts/devices. Cloud snapshots are limited by Firestore's document size limit (1 MiB). Local data remains on the device after sign-out.

## Usage
Enter any known nutrition values manually; blanks mean unknown. Reports sum known values and average only days with recorded values. Targets have effective dates. Quick Add copies values into a form before saving. No nutritional conversion formulas or external nutrition APIs. Meter scale is automatically rounded to fit targets and recorded values. JSON restore replaces local data. CSV exports entries only.
