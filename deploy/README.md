# Deploying

Merging to `main` publishes the site. The `image` workflow builds it into a container image, checks it and pushes
it to `ghcr.io/ananaso/adavidson.us:main`. Within the hour, `podman-auto-update.timer` on the server pulls it and
restarts `adavidson-site`, and rolls back if the new one does not pass its health check. Nothing is copied to the
server by hand, apart from the files in [Files beside the site](#files-beside-the-site).

The server's Caddy terminates TLS and proxies to the container, which runs its own Caddy on
`127.0.0.1:8720` and serves only static files.

## Moving the server to the image

Do this once, on the server, from a checkout of this repository. The cycling-training setup already provides two
things it relies on: the `containers` lines in `/etc/subuid` and `/etc/subgid` (for `UserNS=auto`), and
`podman-auto-update.timer` running hourly.

### 1. Image

Merge to `main` and wait for the `image` workflow to pass. GitHub makes a new package **private** even when its
repository is public. On the package's page (your GitHub profile → Packages → `adavidson.us` → Package settings),
set the visibility to **Public**, then check that the server can pull it without signing in:

```sh
sudo podman pull ghcr.io/ananaso/adavidson.us:main
```

### 2. Port

```sh
sudo ss -ltnp | grep ':8720 ' || echo "port free"
```

### 3. Files beside the site

The resume is not in the repository, so the image does not have it. It lives in a folder on the server that the
container serves after the built site (a file of the same name in the site wins). Copy it from the old site
folder:

```sh
sudo install -d -m 755 /srv/adavidson.us-extra
sudo install -m 644 /srv/adavidson.us/resume_adavidson.pdf /srv/adavidson.us-extra/
```

### 4. Container

```sh
sudo cp deploy/adavidson-site.container /etc/containers/systemd/
sudo systemctl daemon-reload
sudo systemctl start adavidson-site
curl -sI http://127.0.0.1:8720/ | head -1                       # 200
curl -sI http://127.0.0.1:8720/resume | head -1                 # 200
curl -sI http://127.0.0.1:8720/resume_adavidson.pdf | head -1   # 200
```

### 5. Caddy

In the Caddyfile, replace the `adavidson.us` block (leave the `www.adavidson.us` redirect as it is) with:

```caddyfile
adavidson.us {
	reverse_proxy 127.0.0.1:8720
}
```

Compression and the `.html` lookup now happen in the container. Then:

```sh
sudo caddy validate --config /etc/caddy/Caddyfile && sudo systemctl reload caddy
```

Open https://adavidson.us in a private window: the home page, Resume, Books and the resume download should all work.

### 6. Automatic updates

```sh
sudo podman auto-update --dry-run   # lists adavidson-site with the others
```

### 7. Clean up

Once the site has worked from the container for a while, the old folder and the rsync access are no longer used:

```sh
sudo rm -rf /srv/adavidson.us
```

If the `asahi-deploy` SSH host (on your own computer) points at an account that existed only to receive the
rsync, remove that account's key, or the account itself.

## Updating the resume

Copy the new PDF to the server, then:

```sh
sudo install -m 644 resume_adavidson.pdf /srv/adavidson.us-extra/
```

It is served at once: no restart, no rebuild. Any other file put in that folder is served at the same path too.
For local development, keep a copy in `static/` (it is ignored by git and left out of the image).

## A bad update

An update that fails its health check is rolled back automatically. For one that serves but looks wrong, every
published image also has a `YYYYMMDD-commit` tag (listed on the package's GitHub page). Put that tag in place of
`main` on the `Image=` line of `/etc/containers/systemd/adavidson-site.container`, then:

```sh
sudo systemctl daemon-reload && sudo systemctl restart adavidson-site
```

It stays on that version until the line is set back to `main`.
