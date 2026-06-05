import { Client } from "discordx";
import { getRedisConnection } from "../../services/redisService.js";
import { EmbedBuilder } from "discord.js";

export async function fortuneFrenzyLogger(client: Client) {
	const redis = await getRedisConnection();
	const webhook = await client.fetchWebhook(
		"1325279359732416626",
		"K8UeNiHu3ELhVG4uUHvSqyP28c7Kkbm089Hr_vD4eUJLc3Pa4CzEcCIUHJln8jqjNk-e",
	);

	redis.pSubscribe("api_discord_log", async (data) => {
		const parsed = JSON.parse(data) as {
			title: string;
			description: string;
			priority: "Log" | "Warning" | "Danger" | "EmergencyWakeTheFuckUpNow";
		};

		webhook.send({
			embeds: [
				new EmbedBuilder().setTitle(parsed.title).setDescription(parsed.description).setColor(
					{
						Log: 0x00ff00,
						Warning: 0xffff00,
						Danger: 0xff0000,
						EmergencyWakeTheFuckUpNow: 0xff0000,
					}[parsed.priority],
				),
			],
		});
	});
}
