# Setup commands and settings

These commands exist in one form, so they have no language menu. Where the command depends on the operating system, show both.

## Install

<!-- from: /guides/quickstart/#1 /guides/quickstart/#2 /guides/quickstart/#3 /guides/quickstart/#4 /guides/using-the-api/#0 /guides/using-the-api/#2 -->

Go, Java, PHP, Ruby and cURL need nothing to install, because their samples send plain HTTP requests.

#### Command line, Homebrew

```sh
brew install runwayml/tap/runway
```

#### Command line, npm

```sh
npm install --global @runwayml/cli
```

#### TypeScript and JavaScript

```sh
npm install --save @runwayml/sdk
```

#### Python

```sh
pip install runwayml python-dotenv
```

#### Python httpx

```sh
pip install httpx
```

## Save your API key

<!-- from: /guides/quickstart/#5 /guides/quickstart/#6 /guides/quickstart/#7 /guides/quickstart/#8 /guides/quickstart/#9 /guides/quickstart/#10 /guides/quickstart/#11 -->

The command line tool signs in through your browser. The other commands ask for the key without showing it, save it in `.env` and keep that file out of Git.

#### Command line

```sh
runway auth login
```

#### macOS and Linux

```sh
bash -c 'printf "Paste your API key: "; read -rs k; echo; [ -n "$k" ] && printf "RUNWAYML_API_SECRET=%s\n" "$k" > .env' && printf '\n.env\n' >> .gitignore || echo "No key saved. Run this again."
```

#### Windows

```powershell
& {
  $k = [Net.NetworkCredential]::new('', (Read-Host "Paste your API key" -AsSecureString)).Password
  if (-not $k) { Write-Host "No key saved. Run this again."; return }
  "RUNWAYML_API_SECRET=$k" | Set-Content .env
  Add-Content .gitignore "`n.env"
}
```

## Set the key as a variable

<!-- from: /guides/setup/#0 /guides/setup/#1 /characters/quickstart/#2 /characters/integration/#3 -->

#### macOS and Linux

```sh
export RUNWAYML_API_SECRET="YOUR_API_KEY"
```

#### Windows

```powershell
setx RUNWAYML_API_SECRET "YOUR_API_KEY"
```

#### .env

```dotenv
RUNWAYML_API_SECRET=YOUR_API_KEY
```

## Check your sign-in and credits

<!-- from: /guides/quickstart/#12 -->

#### Command line

```sh
runway auth status
```

## Run a sample

<!-- from: /guides/quickstart/#15 /guides/quickstart/#17 /guides/quickstart/#22 /guides/quickstart/#24 -->

Runway saves its samples as `image` and `video` files. The Python samples there load `.env` themselves with `python-dotenv`. For ours, load the key first.

#### TypeScript

```sh
npx tsx --env-file=.env image.ts
```

#### JavaScript

```sh
node --env-file=.env image.mjs
```

#### Python

```sh
set -a; source .env; set +a
python image.py
```

#### Go

```sh
set -a; source .env; set +a
go run image.go
```

#### Java

```sh
set -a; source .env; set +a
java Main.java
```

#### PHP

```sh
set -a; source .env; set +a
php image.php
```

#### Ruby

```sh
set -a; source .env; set +a
ruby image.rb
```

#### cURL

```sh
set -a; source .env; set +a
bash image.sh
```

## Find a leaked key

<!-- from: /guides/go-live/#0 -->

#### Git

```sh
# Search a git repository for Runway API key prefixes
git grep "key_"
```

## Check an input file's headers

<!-- from: /errors/troubleshooting/#1 /errors/troubleshooting/#2 -->

Look for a `200` status, a `content-type` that matches the file and a `content-length`.

#### cURL

```sh
curl "https://example.com/assets/image.jpg" \
  -I \
  -H "User-Agent: RunwayML API/1.0"
```

## Connect the MCP server

<!-- from: /guides/mcp/#0 /guides/mcp/#1 /guides/mcp/#2 /guides/mcp/#3 /guides/mcp/#4 /guides/mcp/#5 /guides/mcp/#6 -->

#### Server address

```text
https://dev.runwayml.com/mcp
```

#### Cursor

```json
{
  "mcpServers": {
    "Runway Dev": {
      "url": "https://dev.runwayml.com/mcp"
    }
  }
}
```

#### Claude Code

```sh
claude mcp add --transport http --scope user runway-dev-mcp https://dev.runwayml.com/mcp/claude
claude mcp login runway-dev-mcp
```

#### Claude Code, without a browser

```sh
claude mcp login runway-dev-mcp --no-browser
```

#### Codex

```sh
codex mcp add runway-dev-mcp --url https://dev.runwayml.com/mcp
codex mcp login runway-dev-mcp
```

#### Codex config.toml

```toml
[mcp_servers.runway-dev-mcp]
url = "https://dev.runwayml.com/mcp"
```

## Install the coding agent plugin

<!-- from: /guides/plugin/#0 /guides/plugin/#1 /guides/plugin/#2 /guides/plugin/#3 /guides/plugin/#4 /guides/plugin/#5 -->

#### Codex

```sh
codex plugin marketplace add runwayml/skills
codex plugin add runway-api@runway-dev
codex mcp login runway-dev
```

#### Cursor

```text
/add-plugin runway-api
```

#### Grok Bot

```sh
open "grokbot://app/v1/plugin/add?id=78556856"
```

#### Claude Code

```sh
claude plugin marketplace add anthropics/claude-plugins-official
claude plugin install runway-api@claude-plugins-official
claude mcp login plugin:runway-api:runway-dev
```

#### Claude Code, update

```sh
claude plugin marketplace update claude-plugins-official
claude plugin update runway-api@claude-plugins-official -y
```

#### Other agents

```sh
npx skills add runwayml/skills --skill runway-dev-setup --skill runway-dev --skill runway-dev-models -a <agent> -y
```

## Start from a Characters template

<!-- from: /characters/quickstart/#0 /characters/quickstart/#1 /characters/quickstart/#3 /characters/troubleshooting/#2 /characters/troubleshooting/#3 -->

#### Next.js

```sh
npx degit runwayml/avatars-sdk-react/examples/nextjs-simple my-avatar-app
cd my-avatar-app
npm install
# Add your API key to .env
npm run dev
```

#### Without React

```sh
npx degit runwayml/avatars-sdk-react/examples/vanilla-js my-avatar-app
cd my-avatar-app
npm install
# Add your API key to .env
npm run dev
```

## Install the Characters packages

<!-- from: /characters/integration/#1 /characters/integration/#7 /characters/elevenlabs/#1 /characters/livekit/#0 /characters/livekit/#1 -->

#### React

```sh
npm install @runwayml/sdk @runwayml/avatars-react
```

#### Without React

```sh
npm install @runwayml/sdk @runwayml/avatars
```

#### ElevenLabs

```sh
npm install @runwayml/avatars @runwayml/avatars-react
```

#### LiveKit, Python

```sh
pip install livekit-plugins-runway
```

#### LiveKit, Node.js

```sh
npm install @livekit/agents-plugin-runway
```

## Settings for the Characters integrations

<!-- from: /characters/elevenlabs/#0 /characters/livekit/#2 -->

#### ElevenLabs .env

```dotenv
RUNWAYML_API_SECRET=...
RUNWAY_AVATAR_ID=...
ELEVENLABS_API_KEY=...
ELEVENLABS_AGENT_ID=...
```

#### LiveKit .env

```dotenv
RUNWAYML_API_SECRET=...
LIVEKIT_URL=...
LIVEKIT_API_KEY=...
LIVEKIT_API_SECRET=...
GOOGLE_API_KEY=...
```
