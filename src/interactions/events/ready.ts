import { GuildMember, Message } from "discord.js";
import { ArgsOf, Client, Discord, On } from "discordx";
import { getMariaConnection } from "../../services/mariaService.js";
import noblox from "noblox.js";
import generateCase from "../../utils/generateCase.js";
import { fortuneFrenzyLogger } from "../../utils/monitors/fortuneFrenzyLogger.js";

@Discord()
export class ready {
	@On({ event: "ready" })
	async ready(_: any, client: Client, guardPayload: any) {
		console.log(`Ready! Logged in as ${client.user?.tag}`);

		const guild = client.guilds.cache.get("1169775476739411978");
		const channel = guild?.channels.cache.get("1301571590915625000");

		// fortuneFrenzyLogger(client);

		void client.initApplicationCommands();
	}

	@On({ event: "guildMemberAdd" })
	async onGuildMemberAdd([member]: ArgsOf<"guildMemberAdd">, client: Client) {
		if (member.guild.id !== "1169775476739411978") return;
		try {
			member.roles.add("1169775476756201633");
		} catch (error) {}
	}
}
