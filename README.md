# UnrealSMP Website

A responsive Next.js website for UnrealSMP with a black/red neon theme, Java + Bedrock server cards, copy-IP buttons, Discord link, searchable rules, and live server status.

## Server details
- Java: `play72.nightcloud.net:25571`
- Bedrock: `play72.nightcloud.net` port `25582`
- Version: `1.21.1+`
- Max players: `50`
- Discord: https://discord.gg/p6EDKukjgc

## Run locally
1. Install Node.js 18.17+.
2. Open this folder in a terminal.
3. Run `npm install`
4. Run `npm run dev`
5. Open http://localhost:3000

## Deploy to Vercel
1. Upload this project to a GitHub repository.
2. In Vercel, choose **Add New → Project** and import that repository.
3. Keep the default Next.js settings and click **Deploy**.

The status panel checks the server through the public mcsrvstat.us API about once per minute. If that service is unavailable, the page still works; the status may show as unavailable/offline.

## Editing rules
All rule text is in `app/page.tsx` in the `rules` array. The Kit Rules section currently directs players to the dedicated Discord channel because no full kit-rule text was supplied.
