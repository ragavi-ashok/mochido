# MochiDo

**Tiny tasks. Sweet progress.**

MochiDo is a cozy goal-building app that turns big goals into tiny daily actions. Users create a personal goal, receive small tasks, and watch their visual world grow as they complete progress.

The app is built with **Next.js**, deployed on **Vercel**, and uses **AWS DynamoDB** as the primary database for storing guest profiles, plans, tasks, and daily progress history.

## Live Demo

Add Vercel link after deployment.

## GitHub Repository

https://github.com/ragavi-ashok/mochido

## Why MochiDo?

Big goals can feel overwhelming. MochiDo makes progress feel smaller, softer, and more rewarding.

Instead of a plain to-do list, MochiDo connects each completed task to a visual world. As users complete tiny actions, their room, island, city, or study desk grows with them.

## Features

* Create a guest profile with a name
* Create multiple goal plans
* View previous saved plans
* Open and continue old plans
* Choose a goal category:

  * Health
  * Career
  * Home
  * Learning
* Choose a rhythm:

  * One-time goal
  * Daily ritual
* Complete daily tasks
* Store task completion history by date
* Calculate progress, streaks, upgrade stages, and world level
* Save and load progress from AWS DynamoDB

## Tech Stack

* **Frontend:** Next.js, React, TypeScript, Tailwind CSS
* **Backend:** Next.js API Routes
* **Database:** AWS DynamoDB
* **Deployment:** Vercel
* **Cloud SDK:** AWS SDK for JavaScript

## AWS DynamoDB Architecture

MochiDo uses a single-table DynamoDB design.

### Table

```text
MochiDoTable
```

### Primary Key Design

```text
PK = USER#<guestUserId>
SK = PLAN#<planId>
```

Example:

```text
PK = USER#guest-1782754961
SK = PLAN#plan-1782755110
```

Each guest user gets their own DynamoDB partition. Each plan is stored as a sorted item under that user.

This allows MochiDo to query all plans for one user without scanning the full table.

## Data Model

Each plan item stores:

```text
userId
userName
planId
goalTitle
goalType
visualWorld
repeatType
tasks
dailyHistory
createdAt
updatedAt
```

The `dailyHistory` field stores task completion history by date.

Example:

```text
dailyHistory: {
  "2026-06-29": [1, 2, 3]
}
```

This means the user completed tasks 1, 2, and 3 on that date.

## Core App Flow

```text
User enters name
→ App creates or reuses a guest user ID
→ User creates a goal plan
→ Plan is saved to DynamoDB
→ Homepage queries previous plans for that guest user
→ User opens a saved plan
→ Dashboard loads the selected plan from DynamoDB
→ User completes tasks
→ dailyHistory updates in DynamoDB
→ Visual world updates from saved progress
```

## Why DynamoDB Matters

DynamoDB powers the core product experience:

* Previous plans are loaded from DynamoDB
* Daily progress is saved in DynamoDB
* Each user’s data is partitioned by guest user ID
* The dashboard state is rebuilt from persisted database data
* The app can scale to multiple users and multiple plans per user

## Scalability

The current MVP uses browser-based guest identity. In a production version, the guest user ID can be replaced with an authenticated user ID from an auth provider.

The DynamoDB access pattern would remain similar:

```text
PK = USER#<authenticatedUserId>
SK = PLAN#<planId>
```

Future entities can be added using new sort key prefixes:

```text
SK = PROFILE
SK = PLAN#<planId>
SK = EVENT#<timestamp>
SK = BADGE#<badgeId>
```

This keeps the app flexible while preserving fast user-specific queries.

## Environment Variables

Create a `.env.local` file locally with:

```text
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
AWS_REGION=
DYNAMODB_TABLE_NAME=
```

For this project:

```text
AWS_REGION=us-east-2
DYNAMODB_TABLE_NAME=MochiDoTable
```

Never commit `.env.local` or AWS secret keys.

## Local Development

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build the app:

```bash
npm run build
```

## Deployment

The app is deployed on Vercel.

Required Vercel environment variables:

```text
AWS_ACCESS_KEY_ID
AWS_SECRET_ACCESS_KEY
AWS_REGION
DYNAMODB_TABLE_NAME
```

## Hackathon Submission Summary

MochiDo is a full-stack productivity app that uses Vercel for the frontend and API routes, and AWS DynamoDB as the primary backend database. It stores guest user profiles, multiple user-specific plans, task templates, daily completion history, and progress state.

The app uses a DynamoDB single-table design with `PK` and `SK` to retrieve previous plans and persist progress for each user.

## Author

Built by Ragavi Ashok.

## Rights

Copyright © 2026 Ragavi Ashok. All rights reserved.

This project is provided for portfolio and hackathon judging purposes. No license is granted for copying, modifying, distributing, or using this code without permission.
