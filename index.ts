import { Client, CommandInteraction, Member } from "eris"
import type { InteractionDataOptions } from "eris"

const bot = new Client(process.env.DISCORD_TOKEN ?? "")

bot.on("ready", async () => {
	console.log("Bot online")

	await bot.createCommand({
		name: "gato",
		description: "Find out which gato someone is",
		type: 1,
		options: [
			{
				type: 6,
				name: "user",
				description: "The user to check",
				required: false
			} as any
		]
	})
})

function getTargetName(interaction: CommandInteraction): string {
	const userOption = interaction.data.options?.find(
		(o) => (o as InteractionDataOptions & { value?: string }).name === "user"
	) as (InteractionDataOptions & { value?: string }) | undefined

	let username: string | undefined
	let nickname: string | undefined

	if (userOption?.value) {
		if (interaction.guildID) {
			const guild = bot.guilds.get(interaction.guildID)
			const member = guild?.members.get(userOption.value)
			if (member) nickname = member.nick ?? undefined
		}
		const user = bot.users.get(userOption.value)
		username = user?.username ?? "Unknown"
	} else {
		const member = interaction.member as Member | undefined
		username = member?.username ?? member?.user?.username ?? "Unknown"
		nickname = member?.nick ?? undefined
	}

	return nickname ?? username
}

async function fetchGato(username: string) {
	const res = await fetch(
		`https://gatos.ziad87.net/gato?username=${encodeURIComponent(username)}`
	)
	if (!res.ok) throw new Error("Failed to fetch gato")
	return (await res.json()) as { name: string; style: string; id: string; type: string }
}

bot.on("interactionCreate", async (interaction: CommandInteraction) => {
	if (interaction.type !== 2 || interaction.data.name !== "gato") return

	try {
		const nameToUse = getTargetName(interaction)
		const data = await fetchGato(nameToUse)

		const title = /^[aieouAIEOU]/.test(data.name)
			? `YOU, ${nameToUse}, ARE AN`
			: `YOU, ${nameToUse}, ARE A`

		await interaction.createMessage({
			embeds: [
				{
					title,
					description: data.name,
					image: { url: `https://gatos.ziad87.net/static/${data.id}.${data.type}` }
				}
			]
		})
	} catch (err) {
		console.error(err)
		await interaction.createMessage("Failed to fetch gato.")
	}
})

bot.connect()
