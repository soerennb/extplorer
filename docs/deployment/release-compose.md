# Docker release bundle

Obtain the Compose bundle and its SHA-256 file from the same
[eXtplorer release](https://github.com/soerennb/extplorer/releases). Run
`sha256sum -c eXtplorer-*-compose.tar.gz.sha256` before extracting the bundle.
Its Compose file references the public PHP application and Nginx images by
digest. Docker selects the image for AMD64 or ARM64.

Set `EXTPLORER_BASE_URL` to the public URL, including its trailing slash. On first
installation, place the initial administrator password in a mode-600 file
and set `EXTPLORER_ADMIN_PASSWORD_HOST_FILE` to its absolute path. Start the stack
from the extracted directory.

```sh
docker compose -f docker-compose.yml -f docker-compose.secrets.yml.example pull
docker compose -f docker-compose.yml -f docker-compose.secrets.yml.example up -d --wait
```

For an existing Docker deployment, back up persistent state, configuration and
the encryption key first. Reuse the same Compose project name so the new
containers attach to the existing code and writable volumes. Keep existing
environment and secret files. Review any `EXTPLORER_IMAGE_REF` override so it
selects the intended application version. Add the bundled Dokploy override
if the deployment uses Traefik.

For rollback, stop writes and redeploy the previous version's Compose files
with the same project name. Restore the corresponding data and configuration
backup if required by the version you are rolling back to. See the
[Docker deployment instructions](https://github.com/soerennb/extplorer#-docker-ghcr-images)
for details on external authentication, storage and data rollback.
