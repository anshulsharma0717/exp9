# exp9

## Student Details

- **Name:** Anshul Sharma
- **UID:** 24BDA70368
- **Group:** 24BDS-3(B)

---

## Title
**Experiment 9 – Dockerized React App with Terraform & CI/CD**

---

## Project Structure

```
exp-9-main/
├── frontend/        # React + Vite frontend with Dockerfile & Nginx
├── terraform/       # Infrastructure as Code (Terraform)
└── .github/         # GitHub Actions CI/CD workflows
```

---

## Experiments Overview

### Frontend (React + Vite)
- Built with React and Vite
- Dockerized using Nginx
- ESLint configured for code quality

### Terraform
- Infrastructure provisioning using Terraform
- Defined in `main.tf`, `variables.tf`, `outputs.tf`

### CI/CD
- GitHub Actions workflow for automated deployment

---

## Requirements
- Node.js >= 18.x
- Docker
- Terraform >= 1.x

## Dependencies
| Package | Version |
|---|---|
| react | ^18.x |
| vite | ^5.x |
| eslint | ^9.x |

---

## Setup & Installation

```bash
# Frontend
cd frontend
npm install
npm run dev

# Build for production
npm run build

# Docker
docker build -t exp9-frontend .
docker run -p 80:80 exp9-frontend
```
