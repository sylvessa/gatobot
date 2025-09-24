# gatobot

A simple Discord bot built with [Eris](https://abal.moe/Eris/) and [Bun](https://bun.sh) that provides a `/gato` command.
It just returns a gato, based on a users username, fetched from https://gatos.ziad87.net/

---

## Requirements

* [Bun](https://bun.sh) installed
* A Discord bot (duh)

---

## Setup

1. Clone this project
2. Copy `.env.example` to `.env` and edit it:

```bash
cp .env.example .env
```

Fill in your Discord bot token:

```
DISCORD_TOKEN=your_bot_token_here
```

3. Install dependencies:

```bash
bun i
```

4. Run the bot:

```bash
bun index
```

## `/gato` command:

* If no user is given, it fetches the gato for **you**.
* If a user is mentioned, it fetches the gato for **them**.

**Example response:**

```
YOU, <name>, ARE A happy gato
```

With an embedded gato image.
