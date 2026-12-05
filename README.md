# openGym.nl

A self-hosted [openGym](https://opengym.ch) server, open by invitation.

openGym.nl is my installation of openGym, the free and open-source gym and body-weight tracker
by Duarte Santos. I use it myself, and anyone with an invite code can create an account on it.
The app runs at [app.opengym.nl](https://app.opengym.nl); this repository contains the
landing page at [opengym.nl](https://opengym.nl).

## What is openGym?

openGym lets you plan routines, follow guided workouts and track your weight and progress.
It is free, open source (AGPL-3.0) and has no ads.

- **Apps for iPhone and Android**, for your phone at the gym.
- **Self-hostable**, with your own server and web app. openGym.nl is one such installation.
- **Open source**, with the code on [GitHub](https://github.com/DuarteSantos8/openGym).

All features, the demo and downloads are on [opengym.ch](https://opengym.ch).

## What an account here adds

- **A web app**: openGym in the browser on your laptop, tablet or phone.
- **A big screen**: put your routines together on a laptop instead of a phone.
- **A backup**: your routines and training history are stored on the server.
- **Sync**: connect the openGym app on your phone; all your devices see the same data.
- **Anonymity**: you only pick a nickname and sign in with a passkey.

## Signing up

New accounts need an invite code, which you can request on [opengym.nl](https://opengym.nl/#invite).
With the code, open [app.opengym.nl](https://app.opengym.nl), choose *Create new profile*,
pick a nickname and create a passkey.

## Credits

openGym is made by Duarte Santos and the openGym community. openGym.nl is not affiliated with
the official project; all credit for the app goes to them. If you enjoy openGym, consider
[supporting its creator](https://buymeacoffee.com/duartesantos).

openGym.nl is offered free of charge, as is, without any guarantee of availability or data
retention.

Contact: [contact@opengym.nl](mailto:contact@opengym.nl)

## Source and license

This repository holds the landing page on opengym.nl (`public/`) and the Cloudflare Worker
that forwards invite requests (`src/worker.js`). It is public so you can see exactly what runs
there.

Copyright © 2026 Hugo Pfister. Licensed under the
[GNU Affero General Public License v3.0 or later](LICENSE), the same license family as
openGym itself. The names openGym and openGym.nl are not covered by the license.

Pull requests are not accepted; see [CONTRIBUTING.md](CONTRIBUTING.md). Security issues: see
[SECURITY.md](SECURITY.md).
