# Contributing to RepoReady

Start with a small reproducible problem. Search existing issues first. Include a public example or a few fictional paths and the expected result. Keep private paths and access tokens out of reports.

1. Fork the project, clone your fork and create a branch.
2. For a scanner change, add a failing example to scanner.test.js. Run `node --test` with Node 24.
3. Edit scanner.js for detection, app.js for behavior, or index.html and style.css for presentation.
4. Run the tests again. Open index.html and check the sample, filters, download, keyboard navigation and a narrow screen in both themes.
5. Open a pull request describing the change, test results and any new false positives. Include a screenshot for a visual change.

Keep checks understandable, avoid unnecessary dependencies and never execute code from scanned projects.

## Release checks

Compare octocat/Hello-World with a second public repository. Check README hints, each template, the badge link, history after reload and clearing history. Check narrow screens for horizontal scrolling. Use fictional filenames when reporting private project issues.
