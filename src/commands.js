
import { InlineKeyboard } from "grammy"

export function registerCommands(bot) {

  const keyboard = new InlineKeyboard()
    .url("Official X 🐦", "https://x.com/RealChillbara")
    .row()
    .url("Pump.fun 🚀", "https://pump.fun/u/j_m13")
    .row()
    .text("About Chillbara 🐻", "about")

  bot.command("start", async (ctx) => {
    await ctx.reply(
      `🐻 Welcome to CHILLBARA!

The official home of Chillbara.

A community-driven meme project built around a chill bear.

🚀 Follow our official pages and stay connected!

⚠️ Always verify official links. Beware of fake tokens and impersonators.`,
      { reply_markup: keyboard }
    )
  })

  bot.command("help", (ctx) =>
    ctx.reply(
      `🐻 CHILLBARA BOT

/start - Start the bot
/help - Show commands
/about - About Chillbara
/links - Official links
/ping - Check bot status
/id - Show your ID

Stay chill! 🐻`
    )
  )

  bot.command("about", (ctx) =>
    ctx.reply(
      `🐻 ABOUT CHILLBARA

Chillbara is a chill bear meme project.

Our goal is to build a recognizable identity and a community around Chillbara.

Follow our official channels to stay updated.

Stay chill.`
    )
  )

  bot.command("links", (ctx) =>
    ctx.reply(
      `🐻 OFFICIAL CHILLBARA LINKS

X: https://x.com/RealChillbara

Pump.fun: https://pump.fun/u/j_m13

⚠️ Only trust these official links.`
    )
  )

  bot.command("ping", (ctx) => ctx.reply("🐻 Chillbara is alive!"))

  bot.command("id", (ctx) =>
    ctx.reply(
      `Chat ID: ${ctx.chat.id}\nYour ID: ${ctx.from?.id ?? "unknown"}`
    )
  )

  bot.callbackQuery("about", async (ctx) => {
    await ctx.answerCallbackQuery()
    await ctx.reply(
      "🐻 Chillbara is a chill bear meme project. Follow our official X and Pump.fun pages!"
    )
  })

  bot.on("message:text", async (ctx) => {
    if (ctx.message.text.startsWith("/")) return
    await ctx.reply(
      "🐻 Thanks for messaging CHILLBARA!\n\nUse /help to see what I can do."
    )
  })
}
