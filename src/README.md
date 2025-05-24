# 🔐 Next.js Client Auth – Fullstack App (Client Side)

This project implements the **client side** of a full-stack authentication system using **Next.js App Router**. It supports login, signup (with first name and last name), and protected dashboard functionality using secure, cookie-based JWT sessions.

---

## 📁 Directory Structure

/app
├── page.tsx              # Home landing page
├── login/
│   └── page.tsx          # Login form page
├── signup/
│   └── page.tsx          # Signup form page
├── dashboard/
│   └── page.tsx          # Protected dashboard page

/client
├── components/
│   └── AuthForm.tsx      # Reusable login/signup form component
├── lib/
│   └── api.ts            # Utility for making API POST requests


---

## 💡 Features

- ✅ Reusable AuthForm with dynamic mode (login or signup)
- ✅ Includes first name and last name fields for signup
- ✅ Protected dashboard that redirects unauthenticated users
- ✅ Cookie-based session management
- ✅ Responsive and minimal UI

---

## 🧠 Components

### AuthForm
- Located in `/client/components/AuthForm.tsx`
- Props: `type: 'login' | 'signup'`
- Fields:
  - Email & Password (always)
  - First Name & Last Name (signup only)

---

## 🚦 Routing Overview

| Path            | Purpose                     |
|-----------------|-----------------------------|
| `/`             | Home with navigation        |
| `/login`        | Login form                  |
| `/signup`       | Signup form                 |
| `/dashboard`    | Protected user dashboard    |

---

## 📡 API Integration

> These are expected to be provided by your backend:

| Endpoint             | Method | Payload                                |
|----------------------|--------|----------------------------------------|
| `/api/auth/login`    | POST   | `{ email, password }`                  |
| `/api/auth/signup`   | POST   | `{ firstName, lastName, email, password }` |
| `/api/user/me`       | GET    | Uses JWT from cookie to identify user  |

All requests include `credentials: 'include'` for cookie-based auth.

---

## 🛠️ Tech Stack

- [Next.js](https://nextjs.org/)
- TypeScript
- Tailwind CSS (optional styling)
- JWT + HTTP-only Cookies (handled on backend)

---

## 📥 Getting Started

```bash
git clone https://github.com/your-username/next-auth-app.git
cd next-auth-app
npm install
npm run dev
