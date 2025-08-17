import noblox from "noblox.js";
import dotenv from "dotenv";

dotenv.config({ quiet: true });

const settings = {
    shoukdKick: false,
    shouldDeleteAllMessages: true,
};

const triggers = ["roblox.com/games", "free robux", "roblox.com/share"];

async function start() {
    await noblox.setCookie(process.env.ROBLOX_COOKIE);

    const wallPostEvent = noblox.onWallPost(process.env.ROBLOX_GROUP_ID);

    wallPostEvent.on("data", async function (data: noblox.WallPost) {
        const message = data.body;

        for (const trigger of triggers) {
            if (message.includes(trigger)) {
                const poster = data.poster.user;
                const posterId = poster.userId;
                console.log(
                    `⚔️ - We found a traitor ! ${poster.username} (${posterId})`
                );

                if (settings.shoukdKick) {
                    await noblox.exile(process.env.ROBLOX_GROUP_ID, posterId);
                    console.log("Traitor has been exiled !");
                }

                if (settings.shouldDeleteAllMessages) {
                    await noblox.deleteWallPostsByUser(
                        process.env.ROBLOX_GROUP_ID,
                        posterId
                    );
                    console.log("No traces will be left...");
                } else {
                    await noblox.deleteWallPost(
                        process.env.ROBLOX_GROUP_ID,
                        data.id
                    );
                }
            }
        }
    });

    wallPostEvent.on("error", (err) => {
        console.log("Houston, we have a problem !: ", err);
    });

    wallPostEvent.on("connect", () => {
        console.log("🛡️ - Ready to moderate !");
    });

    console.log("WallMod started.");
}

start();
