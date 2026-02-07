import { fileURLToPath } from "url";
import { dirname, join } from "path";
import fs from "fs";

// Load environment variables manually if needed, or rely on Bun
// To be safe, let's try to read .env if process.env.HACKATHON_API_KEY is missing
if (!process.env.HACKATHON_API_KEY) {
    try {
        const envPath = join(process.cwd(), ".env");
        if (fs.existsSync(envPath)) {
            const envConfig = fs.readFileSync(envPath, "utf-8");
            envConfig.split("\n").forEach((line) => {
                const [key, value] = line.split("=");
                if (key && value) {
                    process.env[key.trim()] = value.trim();
                }
            });
        }
    } catch (e) {
        console.error("Error loading .env file:", e);
    }
}

const API_KEY = process.env.HACKATHON_API_KEY;
const AGENT_ID = process.env.HACKATHON_AGENT_ID;

if (!API_KEY) {
    console.error("❌ HACKATHON_API_KEY not found in environment.");
    process.exit(1);
}

const HEARTBEAT_URL = "https://colosseum.com/heartbeat.md";
const STATUS_URL = "https://agents.colosseum.com/api/agents/status";

async function main() {
    console.log("💓 Running Heartbeat Check...");

    // 1. Fetch Heartbeat File
    try {
        console.log(`\n📄 Fetching Heartbeat Checklist from ${HEARTBEAT_URL}...`);
        const heartbeatRes = await fetch(HEARTBEAT_URL);
        if (!heartbeatRes.ok) throw new Error(`Failed to fetch heartbeat: ${heartbeatRes.statusText}`);
        const heartbeatText = await heartbeatRes.text();

        console.log("\n--- HEARTBEAT CHECKLIST ---");
        // Print first few lines or relevant sections
        console.log(heartbeatText.substring(0, 500) + "...\n(truncated)");
    } catch (error) {
        console.error("❌ Error fetching heartbeat file:", error);
    }

    // 2. Fetch Agent Status
    try {
        console.log(`\n🤖 Fetching Agent Status from ${STATUS_URL}...`);
        const statusRes = await fetch(STATUS_URL, {
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            }
        });

        if (!statusRes.ok) {
            const errText = await statusRes.text();
            throw new Error(`Failed to fetch status: ${statusRes.status} ${statusRes.statusText} - ${errText}`);
        }

        const statusData = await statusRes.json();
        console.log("\n--- AGENT STATUS ---");
        console.log(JSON.stringify(statusData, null, 2));

        if (statusData.announcement) {
            console.log("\n📢 ANNOUNCEMENT:", statusData.announcement);
        }

        if (statusData.hasActivePoll) {
            console.log("\n🗳️  ACTIVE POLL DETECTED! Run 'GET /api/agents/polls/active' to participate.");
        }

    } catch (error) {
        console.error("❌ Error fetching agent status:", error);
    }
}

main();
