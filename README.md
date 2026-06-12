# AI Lead Management System

AI-powered lead qualification system that automatically analyzes incoming leads, classifies priority and category, and stores structured results in Supabase.

## Demo

🎥 Video Walkthrough

https://youtu.be/3oB2epDL6rE

---

## Screenshots

### Lead Submission Form

![Landing Page](assets/landing.png)

### n8n Workflow

![Workflow](assets/workflow.png)

### Classified Leads in Supabase

![Supabase](assets/supabase.png)

---

## Features

* Lead submission form
* AI-powered lead analysis using Google Gemini
* Automatic lead categorization
* Priority scoring (Low / Medium / High)
* AI-generated lead summary
* Workflow automation with n8n
* Structured lead storage in Supabase

---

## Architecture

Lead Form → Backend API → n8n Workflow → Google Gemini → Supabase

---

## Workflow

1. User submits a lead through the web form.
2. Backend sends lead data to an n8n webhook.
3. Google Gemini analyzes the lead message.
4. AI generates:

   * Lead category
   * Lead priority
   * Lead summary
5. Processed data is stored in Supabase.

---

## Tech Stack

* Node.js
* Express.js
* Google Gemini API
* n8n
* Supabase
* Railway

---

## Project Structure

```text
assets/
├── landing.png
├── workflow.png
└── supabase.png

backend/
├── src/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   └── services/
├── public/
├── app.js
└── server.js

workflows/
└── lead-classification-workflow.json
```

---

## Environment Variables

```env
SUPABASE_URL=
SUPABASE_KEY=
N8N_WEBHOOK_URL=
PORT=
```

---

## Local Setup

Install dependencies:

```bash
npm install
```

Run server:

```bash
npm start
```

---

## n8n Setup

Import:

```text
workflows/lead-classification-workflow.json
```

Configure:

* Google Gemini credentials
* Supabase credentials
* Webhook URL

Publish workflow and start receiving leads.

---

## Example Output

Each submitted lead receives:

* AI-generated summary
* Business category
* Priority score
* Structured database entry

Example:

```json
{
  "priority": "high",
  "category": "automation",
  "ai_summary": "Lead is actively looking for an AI automation solution."
}
```

---

## Future Improvements

* Email notifications
* CRM integrations
* Multi-model AI support
* Lead dashboard
* Analytics and reporting
* Automated follow-up workflows

```
```