# Option Sandbox

**A free, browser-based options payoff explorer.**

[![Live demo](https://img.shields.io/badge/Live-demo-2ea44f)](https://shimrana00-ux.github.io/option-sandbox/) [![Source](https://img.shields.io/badge/Source-GitHub-181717)](https://github.com/shimrana00-ux/option-sandbox)

Model a single options position at expiration and see how its payoff changes across possible underlying stock prices. No install or account is required.

## Try it

**[Open Option Sandbox](https://shimrana00-ux.github.io/option-sandbox/)**

Choose:
- Long (buy) or short (sell)
- Call or put
- Strike price
- Premium per share
- Number of contracts

The tool plots the expiration payoff and calculates breakeven, maximum profit, and maximum loss. It uses the standard 100-share multiplier per contract.

## Understand the output

The chart is an expiration payoff sketch, not a forecast of the option's market value before expiration. The model is useful for comparing basic payoff shapes and seeing how direction, option type, strike, premium, and contract count affect the result.

## Important limitations

The current payoff sketch does not model commissions, assignment risk, implied volatility, early exercise, or time decay before expiration. It does not connect to a broker, retrieve live option quotes, or place trades.

Use it for education and scenario exploration only. It is not a recommendation to buy or sell an option, and the displayed maximum-profit or maximum-loss figures depend on the selected position and the model's stated assumptions.

## Run locally

Open `index.html` in a modern browser. The page is a standalone browser experience and does not require an application server.

## License

No license file is currently published in this repository. All rights remain with the copyright holder unless a license is added.
