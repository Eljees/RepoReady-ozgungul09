# RepoReady

[Open RepoReady](https://ozgungul09.github.io/RepoReady/) · [Report a missed check](https://github.com/ozgungul09/RepoReady/issues/new/choose) · [Contribute](CONTRIBUTING.md)

A browser-based checklist for your first open-source release. Paste a public GitHub link, see which files a new contributor might struggle to find, and take a Markdown checklist back to your project. No account, token or installation required.

## Try a one-minute review

1. Choose **Try a sample**. The example scores 67/100 because it passes four of six checks.
2. Select **Review first issue** to see how to add a contribution guide.
3. Enter `octocat/Hello-World` or a public GitHub repository URL and select **Scan repository**.
4. Select **Download report**. Open the .md file in any text editor.

## What the score means

Every check has equal weight. We round the percentage of passed checks to the nearest whole number.

| Check | Evidence |
| --- | --- |
| Project overview | README at the root, in docs or .github |
| License file | LICENSE, LICENCE or COPYING at the root |
| Contribution guide | CONTRIBUTING at the root, in docs or .github |
| Test files | Common test directories or test filename patterns |
| GitHub workflows | A YAML file in .github/workflows |
| Windows filenames | No common reserved names, forbidden characters or trailing dots and spaces detected |

A score of 100 cannot tell you whether tests pass, documentation is useful or a license fits your needs. Custom layouts, third-party files and case collisions can give misleading results. This tool does not assess eligibility for any grant.

## Run locally

Download and extract the source archive. Open index.html in a modern browser with app.js, scanner.js, style.css and logo.svg beside it. The sample works offline. Run `node --test` with Node 24 for automated checks.

## Data and limits

The browser requests the default branch file tree directly from api.github.com. No source files are executed or read. GitHub receives the repository name and standard request information. The app stores only your theme preference locally. Large truncated trees are rejected. If GitHub limits requests, wait and retry or use the sample.

## Help improve the checks

Found a real project where the report is wrong? Share a public example or a minimal set of filenames in an issue. See the [contributor guide](CONTRIBUTING.md). Released under the [MIT license](LICENSE).
