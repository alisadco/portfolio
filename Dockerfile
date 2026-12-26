FROM nginx:stable-alpine
LABEL app=portfolio
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY index.html style.css script.js favicon.svg /usr/share/nginx/html/
COPY img /usr/share/nginx/html/img
COPY fonts /usr/share/nginx/html/fonts
