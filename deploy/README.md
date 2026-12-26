# Deploying to TrueNAS with Jenkins

This uses the Jenkins from [TreadBay's setup](https://github.com/alisadco/TreadBay/blob/main/deploy/README.md). Every 5 minutes it looks for new commits on `main`, then:

1. builds the site into an nginx image
2. starts that image on its own and checks that the page and every file it uses can be opened
3. deploys that same image, and waits until it answers

If the build or the check fails, the live site stays as it was.

## Create the job

There are no passwords or settings files to add.

1. In Jenkins, choose **New Item**, name it `portfolio`, pick **Pipeline**.
2. Under **Pipeline**, choose **Pipeline script from SCM**, then **Git**.
3. Repository URL: `https://github.com/alisadco/portfolio.git`. Branch: `*/main`. Script path: `Jenkinsfile`.
4. Save and press **Build Now** once. After that it checks GitHub by itself.

The site is then at `http://<truenas-ip>:8089`. If that port is taken, change `WEB_PORT` in the [Jenkinsfile](../Jenkinsfile).

## Put it on your domain

In Nginx Proxy Manager, add a **Proxy Host**:

| Field | Value |
|---|---|
| Domain names | `portfolio.alisadco.com` |
| Scheme | `http` |
| Forward hostname | the TrueNAS IP address |
| Forward port | `8089` |
| SSL tab | **Request a new SSL Certificate**, with **Force SSL** on |

Leave **Cache Assets** off. With it on, browsers can keep an old stylesheet for a day after a deploy.

The domain has to point to your public address, and your router has to forward ports 80 and 443 to the proxy.

## Good to know

- **Going back a version:** each build keeps its image, tagged with the build number. In a copy of this repository on the server, run this with the number you want:

  ```sh
  sudo env TAG=3 docker compose -p portfolio -f deploy/compose.yaml up -d --wait
  ```

  The next build replaces it again, so also undo the commit that caused the problem.
- **Disk space:** this removes portfolio images that are over a week old and not running:

  ```sh
  sudo docker image prune -a --filter label=app=portfolio --filter until=168h
  ```
