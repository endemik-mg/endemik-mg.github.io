# Versions and rollback

Every change pushed to `main` is published automatically and saved as a
numbered version: **v1, v2, v3 ...** The current version is shown at the
bottom of every page, next to the copyright.

## See all versions

Open **Releases** on the repository page
(https://github.com/endemik-mg/endemik-mg.github.io/releases).
Each release lists the changes it contains and when it went live.

## Go back to an older version

1. Open the **Actions** tab and choose **Deploy to GitHub Pages**.
2. Press **Run workflow**.
3. Type the version you want, for example `v3`, and press **Run workflow**.

In about a minute the site shows that version. The code on `main` is not
touched, so the next change you push publishes the latest code again.

To make an old version permanent, open the bad commit on GitHub and use
**Revert**, or ask Claude to revert it.
