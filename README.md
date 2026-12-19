# 🤖 TBWB — The Best Welcomer Bot

A Slack welcome bot built for the **Hack Club Advent Event**.

TBWB makes Slack communities more welcoming and interactive by automatically greeting new members, celebrating their arrival, and providing useful statistics.

## ✨ Features

### 👋 Automatic Welcome Messages
- Automatically detects when a new member joins a channel.
- Sends a personalized welcome message mentioning the new member.
- Welcomes users with a friendly message and emoji.

### 🎉 Automatic Reactions
- Automatically adds a 🎉 reaction to every welcome message.
- Makes joining a community more fun and engaging.

### 📊 Welcome Statistics
Use `/welcome-stats` to see your bot's statistics.

The command displays:
- Total welcome messages sent.
- Total automatic reactions added.
- Bot status information.

## 🔗 Live Demo

Check out TBWB in action:

[TBWB Demo Channel](https://hackclub.enterprise.slack.com/archives/C0CU1AXFKC6)

## 🛠️ Built With

- **TypeScript** — Main programming language.
- **Node.js** — JavaScript runtime.
- **Slack Bolt** — Slack app framework.
- **dotenv** — Environment variable management.
- **Hack Club Nest** — 24/7 hosting.

## 🚀 Getting Started

### Prerequisites
- Node.js 24+
- npm
- A Slack workspace
- A Slack App with the required permissions

### Installation

Clone the repository:

```bash
git clone https://github.com/RPOXYGEN/tbwb.git
```

Navigate to the project directory:

```bash
cd tbwb
```

Install dependencies:

```bash
npm install
```

### Environment Variables

Create a `.env` file in the root directory:

```env
SLACK_BOT_TOKEN=your_slack_bot_token
SLACK_SIGNING_SECRET=your_signing_secret
CHANNEL_ID=your_channel_id
PORT=3000
```

**Never share your tokens or commit your `.env` file to GitHub!**

### Run Locally

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

Start the production version:

```bash
npm start
```

## 🌐 Hosting

TBWB is hosted on **Hack Club Nest**, a Linux server that keeps the bot running 24/7.

This means the bot can continue welcoming members even when my personal computer is turned off.

## 💡 Project Background

This project was created as part of the **Hack Club Advent Event**.

The goal was to build a useful Slack bot while learning about TypeScript, Slack APIs, event handling, and server deployment.

## 📌 Future Improvements

- More interactive Slack commands.
- Customizable welcome messages.
- More detailed statistics.
- Additional community engagement features.

## 📜 License

This project is open-source. Feel free to explore the code and learn from it!

---

Made with ❤️ for Hack Club Advent.
```