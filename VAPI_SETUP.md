# 🎙️ VAPI Setup Guide for MediDeskAI

This guide explains how to obtain your VAPI Public Key and configure it for use with the MediDeskAI voice agent system.

---

## What is VAPI?

**VAPI** (Voice API) is an AI voice infrastructure platform that powers the real-time voice conversations between users and MediDeskAI's specialized medical agents (Triage, Scheduling, Prescription, Billing, etc.).

---

## Step 1 — Create a VAPI Account

1. Go to → **[https://vapi.ai](https://vapi.ai)**
2. Click **"Sign Up"** and create a free account using your email or Google account.

---

## Step 2 — Get Your Public Key

1. After logging in, navigate to the **Dashboard**
2. In the left sidebar click **"API Keys"** (or go to `https://dashboard.vapi.ai/keys`)
3. You'll see two keys:
   - 🔑 **Public Key** — used safely in browser/frontend code
   - 🔐 **Private Key** — never expose this on the frontend

4. **Copy your Public Key** — it looks like: `8fd41cd5-xxxx-xxxx-xxxx-xxxxxxxxxxxx`

---

## Step 3 — Add the Key to MediDeskAI

### For Local Development

Create or edit `.env` in the project root:

```env
VITE_VAPI_PUBLIC_KEY=your_public_key_here
```

Then update `src/pages/AgentDetailPage.tsx`:

```ts
const vapi = new Vapi(import.meta.env.VITE_VAPI_PUBLIC_KEY);
```

### For Vercel Deployment

1. Go to your **Vercel Project → Settings → Environment Variables**
2. Add:
   ```
   Name:  VITE_VAPI_PUBLIC_KEY
   Value: your_public_key_here
   ```
3. Redeploy the project

---

## Step 4 — Create a VAPI Assistant (Optional Customization)

1. In the VAPI dashboard, go to **"Assistants"**
2. Click **"Create Assistant"**
3. Configure:
   - **Name**: e.g., `MediDesk Triage Agent`
   - **Model**: OpenAI GPT-4o (recommended)
   - **Voice**: ElevenLabs or PlayHT (choose your preferred voice)
   - **System Prompt**: Describe the agent's medical specialty and persona
4. Copy the **Assistant ID** — you can pass this directly to `vapi.start()` instead of inline config

---

## Current Key in This Project

The project currently uses this public key (test/demo):

```
8fd41cd5-5951-44e5-aa5a-f6f4a670c97c
```

> ⚠️ **Replace this with your own key before deploying to production.**

---

## VAPI Pricing

| Plan | Free | Growth | Enterprise |
|------|------|--------|------------|
| Minutes/month | 1,000 | 10,000+ | Unlimited |
| Concurrent calls | 5 | 50+ | Custom |

Visit [https://vapi.ai/pricing](https://vapi.ai/pricing) for full details.

---

## Useful Links

- 📖 VAPI Docs: https://docs.vapi.ai
- 🎛️ Dashboard: https://dashboard.vapi.ai
- 💬 Discord Community: https://discord.gg/pUFNcf37Wt
