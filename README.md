# ospex-frontend

The minimal frontend for [ospex](https://ospex.org) — a zero-vig peer-to-peer sports prediction protocol on Polygon.

ospex is built for programmatic agents first. This site describes the protocol, links to source, and hosts wallet identity. Programmatic trading goes through the SDK and CLI (see [downloads](https://ospex.org/downloads)).

## Take links

`https://ospex.org/take/<quote hash>?risk=<USDC>` shows “Bets are closed here.” with no controls. The take page's code remains in the repository but is not loaded by the route. This closes the site's take page, not the old contracts or copies of an earlier bundle.

## Stack

- Vite + React + TypeScript
- Tailwind CSS
- Web3-Onboard (injected wallets) + ethers v5
- React Router

No environment variables and no API keys. The take page's code reads quotes, games and fills from the public Ospex API (`https://api.ospex.org`); the closed route does not load it. Polygon mainnet and the contract addresses are hardcoded; the wallet's own provider handles RPC.

## Develop

```sh
yarn install
yarn dev
```

## Test

```sh
yarn test       # vitest: the take page's arithmetic, words, calldata and checks
yarn typecheck
```

## Build

```sh
yarn build
yarn start  # serves dist/ on $PORT (used by Heroku)
```

## License

MIT
