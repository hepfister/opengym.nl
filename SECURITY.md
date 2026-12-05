# Security

## Reporting a vulnerability

Email [contact@opengym.nl](mailto:contact@opengym.nl) with "Security" in the subject. Please do
not open a public issue or pull request for security problems.

Include what you found, how to reproduce it and what impact you expect. You will get a reply
as soon as possible; this is a one-person, non-commercial project, so there is no bug bounty
and no guaranteed response time.

## Scope

- **In scope**: this repository, i.e. the landing page on opengym.nl and the Cloudflare
  Worker behind `/api/invite`.
- **The server at app.opengym.nl**: report it to the same address. If the problem is in
  openGym itself rather than in this installation, it will be passed on to the original
  project.
- **The openGym app** (iPhone, Android, server code): report directly to the original project
  at [github.com/DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym).

Please do not test against other people's accounts, send bulk invite requests, or run
automated scanners against app.opengym.nl.
