# 策略之帆 StratVela | 交易信号 API 与历史回测

[免费模拟体验](https://stratvela.net/demo) · [Python 接入](https://stratvela.net/python-signals) · [AI 购买与授权](https://stratvela.net/x402) · [组合研究](https://stratvela.net/portfolio-study)

[Paper demo](https://stratvela.net/demo-en) · [Python guide](https://stratvela.net/python-signals-en) · [x402 and Base USDC](https://stratvela.net/x402-en) · [Portfolio study](https://stratvela.net/portfolio-study-en)

[策略之帆官网](https://stratvela.net/) · [交易软件接入示例](https://stratvela.net/signals) · [四币月度收益和最大回撤](https://stratvela.net/research#capital)

策略之帆为自动交易软件和 AI 智能体提供收盘交易信号。提交自己已收盘的 15 分钟 K 线，按币种获取入场、持有或空仓状态、离场方向和有效期。也可以用自己的历史行情回测。SV-001 对比特币和以太坊每 30 分钟决策，SV-002 对 BNB 和狗狗币每 15 分钟决策。

公开研究免费。自带行情计算需要授权，可连接钱包购买，或由买方授权兼容 x402 v2 和 `stratvela-order-v1` 的客户端使用 Base 主网 USDC 支付。

[Official website](https://stratvela.net/en) · [Trading signals API for bots and AI agents](https://stratvela.net/signals-en) · [Monthly returns and drawdowns](https://stratvela.net/research-en#capital)

StratVela returns trading signals at candle closes and runs backtests on your own 15-minute OHLCV. SV-001 evaluates BTC and ETH every 30 minutes. SV-002 evaluates BNB and DOGE every 15 minutes. Research is free. Custom calculations require paid access via wallet checkout or buyer-authorized x402 v2 with `stratvela-order-v1` on Base (USDC).

## 分币种研究 / Research by asset

[中文研究目录](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/zh/) · [English research guides](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/en/) · [AI 研究目录 / Research JSON](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/research-index.json)

| 配置 / Profile | 中文研究说明 | English guide |
|---|---|---|
| SV-001 · BTC-L | [比特币最大回撤与恢复试算](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/zh/btc/) | [Bitcoin drawdown and recovery](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/en/btc/) |
| SV-001 · ETH-L | [以太坊与买入持有比较](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/zh/eth/) | [Ethereum vs buy and hold](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/en/eth/) |
| SV-002 · BNB-S | [币安币换手与手续费](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/zh/bnb/) | [BNB turnover and fees](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/en/bnb/) |
| SV-002 · DOGE-S | [狗狗币回测起点](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/zh/doge/) | [Dogecoin backtest timing](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/en/doge/) |

[四币历史模拟与风险 / Simulation and risk](https://github.com/hkv-ink/StratVela/blob/e07261bc21ef5f43a82f02c3dab2b24aaf8923a7/RESEARCH.md) · [完整汇总 CSV / All periods](https://raw.githubusercontent.com/hkv-ink/StratVela/e07261bc21ef5f43a82f02c3dab2b24aaf8923a7/performance.csv) · [交易信号与回测接口 / Trading signals and backtesting API](https://github.com/hkv-ink/StratVela/blob/main/API.md#signal-api) · [AI 接入 / Agent guide](https://raw.githubusercontent.com/hkv-ink/StratVela/main/agent-guide.json)

## 检查报告与引用 / Review and citation

- [回测方法](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/zh/methods/) · [Backtesting methods](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/en/methods/)
- [私有计算与授权边界](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/zh/api/) · [Private computation scope](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/en/api/)
- [AI 读取与引用方法](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/zh/agents/) · [AI agent access](https://hkv-ink.github.io/bitcoin-trading-bot-okx/stratvela/en/agents/)

历史模拟不能代表实盘或未来表现。试算中的初始值均为虚构输入。引用数字时请附原始报告、计算区间、杠杆和成本说明。字段缺失表示未知。策略之帆不提供交易所行情，不接收交易所密钥，不保管资金，也不代客交易。

Historical simulations do not establish live or future performance. Calculator defaults are fictional. Cite original reports, dates, leverage and costs. Missing values are unknown. StratVela provides no market feeds, requests no exchange credentials, holds no client funds and executes no orders.

[在 GitHub 直接查看机器可读目录 / View JSON on GitHub](research-index.json)
