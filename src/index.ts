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
let totalWelcomes = 0;

(async () => {

    app.event("member_joined_channel", async ({ event, say, client }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            const message = await say(
                `Welcome to the channel👋, <@${event.user}>! We are glad to have you here!`
            );
            totalWelcomes++;
            if (message.ts) {
                await client.reactions.add({
                    channel: event.channel,
                    timestamp: message.ts,
                    name: "tada",
                });
            }
        }
    });
    app.command("/welcome-stats", async ({ ack, respond }) => {
        await ack();
        await respond({
            text: `
    📊 *TBWB Statistics*

    👋 Total welcome messages: ${totalWelcomes}
    🎉 Automatic reactions: ${totalWelcomes}

    🤖 TBWB is working perfectly!
     `,
        });
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info("Your Slack bot is running!");

})();