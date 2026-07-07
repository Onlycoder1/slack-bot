const axios = require("axios");
require("dotenv").config();

const { App } = require("@slack/bolt");

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});


app.command("/typer2000-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Ping!\nLatency: ${latency}ms` });
});
app.command("/typer2000-help", async ({ ack, respond }) => {
    await ack();
    await respond({
      text:
  `Available Commands:
  /typer2000-ping - Check bot latency
  /typer2000-catfact - Get a cat fact`
    });
  });

app.command("/typer2000-catfact", async ({ ack, respond }) => {
    await ack();
  
    try {
      const response = await axios.get("https://catfact.ninja/fact");
      await respond({ text: `Cat Fact:\n${response.data.fact}` });
    } catch (err) {
      await respond({ text: "Failed to fetch a cat fact." });
    }
  });

(async () => {
  await app.start();
  console.log("bot is running!");
})();
app.command("/typer2000-randomfox", async ({ack, respond}) => {
  await ack();

  try {
    const response = await axios.get("https://randomfox.ca/floof/?ref=apilist.fun")
    const foxImageUrl = response.data.image;
    await respond({
      blocks: [
        {
          type: "image",
          title: {
            type: "plain_text",
            text: "Here is a random fox"
          },
          image_url: foxImageUrl,
          alt_text:"cute random fox"

        }
      ]
    })
  } catch (err) {
    await respond({text: "Failed to find fox."})
  }
});



