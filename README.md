# 欧易 OKX 比特币自动交易软件（Windows 中文版）— MountAlpha 阿尔法峰

**MountAlpha OKX Edition** 是面向 OKX 欧易 USDT 永续合约的 Windows 中文自动交易软件，支持比特币（BTC）和以太坊（ETH）。客户端包含模拟账户、独立实盘控制、持仓与订单记录，以及加密客服和文件传输。

## [比特币、以太坊、BNB 和 DOGE 四币策略回测](https://hkv-ink.github.io/bitcoin-trading-bot-okx/bitcoin-ethereum-strategy-backtest/)

近六年 · 3 倍杠杆 · 2020 年 10 月 9 日至 2026 年 8 月 31 日（世界协调时间）

| 币种 | 累计收益率 | 复合年化收益率 | 最大回撤 |
| :--- | ---: | ---: | ---: |
| BTC | +3,199.05% | 80.96% | 45.46% |
| ETH | +7,932.90% | 110.45% | 51.45% |
| BNB | +3,747.91% | 85.75% | 47.78% |
| DOGE | +9,743.23% | 117.83% | 50.31% |
| 四币组合 | +6,155.77% | 101.71% | 30.71% |

每币初始 1,000 USDT，四币合计从 4,000 增至 250,230.81 USDT。各账户保证金独立，期间不再平衡。四币数据用于策略研究，本版软件支持 BTC 和 ETH。

以上为历史模拟，已扣交易手续费，未计资金费、额外滑点、市场冲击和强平。回测结果不代表实盘收益。

**欧易版支持 SOL、XRP 等其他币种吗？** 目前只支持 BTC 和 ETH。 [查看 20 个币种的支持范围与回测对照](https://hkv-ink.github.io/bitcoin-trading-bot-okx/crypto-trading-bot-coin-support/)

**[使用前先读：策略如何盈利，什么时候容易亏损？](https://hkv-ink.github.io/bitcoin-trading-bot-okx/trend-following-strategy/)**

策略跟随上涨或下跌趋势，方向不利时用止损限制损失，走势延续时用移动止盈保留获利空间。价格反复掉头时可能连续止损。 BTC 和 ETH 在这段回测中的胜率分别为 44.42% 和 43.08%，最长分别连续亏损 9 笔和 7 笔。最大回撤从账户高点计算，个人盈亏取决于入场时间。

[策略收益与回撤说明](https://hkv-ink.github.io/bitcoin-trading-bot-okx/crypto-strategy-returns-drawdown/) · [电脑版模拟交易与软件选择指南](https://hkv-ink.github.io/bitcoin-trading-bot-okx/windows-crypto-paper-trading/)

## Windows 下载

[中文下载与安装指南](https://hkv-ink.github.io/bitcoin-trading-bot-okx/)

[下载 MountAlpha-OKX-Setup.exe](https://github.com/hkv-ink/bitcoin-trading-bot-okx/releases/latest/download/MountAlpha-OKX-Setup.exe)。版本记录和 `SHA256SUMS.txt` 在[最新发行页](https://github.com/hkv-ink/bitcoin-trading-bot-okx/releases/latest)。这里是欧易中文版。币安英文版见 [MountAlpha Binance Edition](https://github.com/hkv-ink/bitcoin-trading-bot-binance)。

## 比特币和以太坊自动交易

| 币种 | 欧易合约 |
| --- | --- |
| 比特币（BTC） | `BTC-USDT-SWAP` |
| 以太坊（ETH） | `ETH-USDT-SWAP` |

这两个币种都可以在客户端勾选，模拟和实盘的币种分别设置。这个版本用于欧易 USDT 永续合约，不支持现货自动交易，也不是以太坊钱包。

## 安装和首次运行

1. 使用 64 位 Windows 和 Microsoft Edge WebView2。安装前在 PowerShell 中核对 SHA-256，确认与 `SHA256SUMS.txt` 一致：
   ```powershell
   Get-FileHash -Algorithm SHA256 .\MountAlpha-OKX-Setup.exe
   ```
2. 打开「OKX 策略运行器 文件传输版」。建议先运行模拟账户；模拟不需要 OKX API 密钥。
3. 实盘默认暂停，需绑定所选账户、完成设备授权，并由用户手动启动。正常升级应在安全维护窗口直接覆盖原目录，不要先卸载，以免清除本地账本和 API 设置。

## 常见问题

**支持币安或现货吗？** 这个版本面向 OKX 欧易 USDT 永续合约。币安使用独立英文版，两边的设置、授权和账户数据不通用。

**下载包里有账户数据吗？** 不包含使用者的 API 密钥或交易账本。请勿在 GitHub Issues 或客服聊天中发送密钥、密码或验证码。

**历史回测或模拟结果能代表实盘收益吗？** 不能。杠杆交易可能造成重大损失，模拟不等于实际成交。使用前请确认所在地区许可本软件相关用途和交易产品。MountAlpha 不是 OKX 欧易官方产品。

## 其他交易所版本

- [Binance 币安英文版](https://hkv-ink.github.io/bitcoin-trading-bot-okx/en/)：Windows 英文自动交易客户端。
- [EasiCoin 分析大师](https://hkv-ink.github.io/bitcoin-trading-bot-okx/easicoin/)：Windows 中文 EasiCoin 永续合约自动交易客户端。

各版本的交易所账户、设置和授权相互独立。请选择对应版本，并确认当地允许相关软件和交易用途。

## 联系支持

使用软件内「联系客服」功能。说明客户端版本和问题现象，并遮挡账号、设备标识、授权码和任何密钥。

开源客服组件的[对应源码、构建说明和许可证](https://github.com/hkv-ink/bitcoin-trading-bot-okx/releases/latest/download/MountAlpha-OKX-Support-Source.zip)作为独立附件提供。随包的 SimpleX 原生库与 [v7.0.3 上游源码](https://github.com/simplex-chat/simplex-chat/tree/v7.0.3)对应。附件不包含私有交易策略。
