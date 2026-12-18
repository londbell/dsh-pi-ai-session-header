export const name = 'pi-ai-session-header'

export function apply(ctx) {
  ctx.on('llm-pi-ai/request-headers', (request, headers, next) => {
    if (request.sessionId && !headers.has('x-deepseek-harness-session-id')) {
      headers.set('x-deepseek-harness-session-id', String(request.sessionId))
    }
    return next()
  })
}
