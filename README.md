# RepoReady

Double-click index.html. Keep app.js and scanner.js alongside it. No installation or login needed.

1. The sample scores 4 / 6. It lacks a contribution guide and a GitHub workflow.
2. Enter octocat/Hello-World and click Scan repository. Live scans send the repository name to GitHub and require internet access.
3. Try an invalid name like hello. Click Try the sample to reset.

## First exercise

Open app.js in a text editor. In demo(), replace 'LICENSE' with 'LICENSE','CONTRIBUTING.md'. Save and refresh. Expect 5 / 6. Undo, save and refresh to restore the example.

## How it works

index.html defines the page and styles. app.js displays results. scanner.js checks filenames for a README, license, contribution guide, tests, GitHub workflows and common Windows path problems. Each check earns one point. File names cannot verify content, test success or program eligibility.

Run node --test with Node.js 24 to run scanner.test.js.