# StudyLingo Setup Guide

---

# Prerequisites

Make sure the following are installed on your system:

- Node.js (v18 or later recommended)
- npm
- MongoDB

Check versions:

```bash
node -v
npm -v
```

---

# 1. Clone the Repository

```bash
git clone https://github.com/WhiteClueGaming/StudyLingo.git
cd StudyLingo
```

---

# 2. Install Dependencies

Install all required packages:

```bash
npm install
```

---

# 3. Create Environment Variables

Create a file named `.env` in the root directory.

Example:

```env
MONGODB_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

---

# 5. Run Development Server

Start the Next.js development server:

```bash
npm run dev
```

The application will run at:

```txt
http://localhost:5000
```

---

# 6. Build for Production

Create an optimized production build:

```bash
npm run build
```

Start production server:

```bash
npm start
```
