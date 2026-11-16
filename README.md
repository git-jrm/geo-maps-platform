# Casamanquehue Website

AWS serverless website for **Casamanquehue**, a professionally managed residential rental business supported by an in-house operations app.

## Overview

This repo is a simple, lightweight website that presents the business.

Built with Route 53, API Gateway and Lambda on AWS.

Daily operations run through [incentives-management](https://github.com/git-jrm/incentives-management), an in-house application for managing recurring activities.

## Architecture

### Request flow

```mermaid
flowchart LR
    U["Visitor"] -->|"domain name"| R53["Route 53<br/>DNS"]
    R53 -->|"resolves to"| APIGW["API Gateway<br/>HTTPS endpoint"]
    APIGW -->|"invokes"| L["AWS Lambda<br/>application logic"]
    L -->|"response"| APIGW
    APIGW -->|"response"| U
```

### Access and permissions (IAM)

```mermaid
flowchart TB
    DEV["Developer"] -->|"least privilege"| IAMU["IAM user / role"]
    IAMU -->|"deploys and manages"| APIGW["API Gateway"]
    IAMU -->|"deploys and manages"| L["AWS Lambda"]
    IAMU -->|"manages DNS records"| R53["Route 53"]
    APIGW -->|"invoke permission"| L
    L -->|"assumes"| ROLE["IAM execution role<br/>minimum required permissions"]
```

## Security

No credentials, access keys or account identifiers are stored in this repository. Secrets are managed outside of version control.

## Status

In production. Stable, low maintenance.
