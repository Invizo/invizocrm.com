# invizocrm.com

The landing page of [InvizoCRM](https://github.com/Invizo/invizocrm). Plain files in `public/`, without scripts.

The documentation is written in `docs/*.md`. After a change, run `pnpm install && pnpm run docs` and commit `docs/` and `public/docs/` together.

To look at it: `python3 -m http.server 4802 --directory public`, then open http://localhost:4802.

To run it: `docker build -t invizocrm-site . && docker run -p 8080:80 invizocrm-site`. It needs a proxy with HTTPS in front.

The pictures are cut from the example pictures of InvizoCRM. All names and homes in them are invented. The fonts Inter and
Bricolage Grotesque are under the SIL Open Font License, see `public/fonts/`.

Keep the statements about features and limits in step with the
[release notes](https://github.com/Invizo/invizocrm/blob/main/CHANGELOG.md).
