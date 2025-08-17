declare global {
    namespace NodeJS {
        interface ProcessEnv {
            ROBLOX_COOKIE: string;
            ROBLOX_GROUP_ID: number;
        }
    }
}

export {};
