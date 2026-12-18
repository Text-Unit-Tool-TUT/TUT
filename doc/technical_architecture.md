# Technical Architecture

## Architecture diagram

![Architecture diagram](./architecture.png)

## Servers

| Name  | Description  | OS | RAM  | CPU | GPU | Hard drive   |
|---|---|---|---|---|---|---|
| application | Server that hosts the application, with the frontend, API and databases | Debian  |  16G | 4  | NA  | 100G  |
| computing | Server that handles computing tasks, specially for the one that requires a GPU | Debian  | 24G  | 4 | Nvidia / 24G  | 1T   |


## Flux

| #  | Protocol | Port | Description |
|----|----------|------|-------------|
| #1 | HTTPS | 443 | Access to the application from Internet |
| #2 | HTTP | 3000 | Nginx reverse-proxy on keystone |
| #3 | HTTP | 4000 | Nginx reverse-proxy on API server |
| #4 & #6 | TCP | 5432 | Communication with Postgresql |
| #5 & #7 | HTTP | 9200 | Communication with ElasticSearch |
| #8 | HTTP | 80 | Access to the computing server from the DMZ |
| #9 | HTTP | 11434 | Local communication with Ollama Server|


## Software

| Name | Version | Description |
|------|---------|-------------|
| Nginx| 1.X | Web server & reverse proxy|
| Kesytone | 5.8 | CMS |
| NodeJs | 22 | Runtime for keystone and API server |
| Postgres | 16 | SQL database |
| ElasticSearch | 8.13 | Search engine |
| Ollama | 0.40 | LLM server |
