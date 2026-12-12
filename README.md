# rwt_hello

A single script that checks the LLM API key works.

## Run
1. Node 24 required.
2. `npm install`
3. `cp .env.example .env` and put your key in `.env`
4. `npm start`

## How it works
`src/index.ts` loads the key from the environment,
creates an Anthropic client, sends one short prompt and prints the reply.