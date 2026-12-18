# dsh-pi-ai-session-header

A lightweight DeepSeek Harness (DSH) Host plugin that forwards the current DSH session ID via the `x-deepseek-harness-session-id` HTTP header on `llm-pi-ai` requests.

## When it applies

- Applies to requests routed through `@deepseek-ai/dsh-llm-pi-ai` (custom/third-party providers such as [Magpie](https://github.com/yetone/magpie) or LiteLLM).
- Requires DSH `>= 0.2.2-alpha.3` (which provides the `llm-pi-ai/request-headers` hook).
- Does not overwrite `x-deepseek-harness-session-id` if it is already present on the request.

## Why

DSH's native `llm-deepseek` adapter sends `x-deepseek-harness-session-id`, whereas `@deepseek-ai/dsh-llm-pi-ai` omits session headers on custom provider routes. Without a session header, gateways like Magpie or LiteLLM cannot group turns into sessions or record gateway conversations.

## Install

In DeepSeek Harness:

1. Open **Plugins** → **Add plugin**.
2. Enter `dsh-pi-ai-session-header` (or select this local directory).
3. Enable the plugin. No restart is required.

## License

MIT
