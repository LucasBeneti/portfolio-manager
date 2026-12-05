# About the app

**Portfolio Manager** is a tool for those who prefer to manage their own investment portfolio without depending on automatic recommendations from third-party platforms. The goal is to help you organize your assets, set allocation goals per category, and keep discipline in your contributions — always based on your own criteria, without giving up control.

Unlike other tools out there, here you have full control over your data: your assets, grades, goals and values are stored in your browser. To update stock and REIT quotes, the registered tickers are sent to the quotes service — your values, grades and goals are not sent. It's a free and open-source alternative for anyone following strategies like **buy and hold** and **value investing** who wants a clear view of where the portfolio is and where it's headed.

### How it works

All data added in the app is stored locally in `localStorage` (browser storage). The only data that leaves your device are the stock and REIT tickers, used exclusively to fetch updated quotes. Your values, grades and goals are never sent to any server.

To make sharing or backing up your data easier, the **Data** button, at the top of the app, has the option to export or import a file with your portfolio data.

#### How do suggestions work?

The suggestion calculation follows a sequence of steps:

1. The current portfolio state is checked: which categories are under- or over-allocated relative to the target;
2. The largest allocation deficits are identified — that is, where the investment "shortfall" is greatest — and those categories are prioritized when distributing the new contribution;
3. With the goals already set (the ideal percentage per category), assets are ordered by the grade you gave each one within its category, generating a "weight" that determines how much to allocate to each asset;
4. The suggestions table is assembled in order of investment deficit.

**Note:** when investing, there may be no suitable product available, or the minimum investment may be higher than the suggested amount. In that case, it's better not to force the purchase in that category and focus on others.

### Improvements being studied

I'm studying ways to prevent the portfolio from becoming too concentrated in a single company or sector. One idea is to cap the maximum weight of an asset (something between 10% and 15%, or 20% for the boldest). In the long run, this tends to make the portfolio more resilient.
