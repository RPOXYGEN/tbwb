import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const token = process.env.SLACK_BOT_TOKEN;
const signingSecret = process.env.SLACK_SIGNING_SECRET;

if (!token || !signingSecret) {
    throw new Error("Missing Slack credentials in .env file!");
}

const app = new App({
    token,
    signingSecret,
});

(async () => {
    await app.start(process.env.PORT || 3000);

    app.logger.info("Your Slack bot is running!");
})();