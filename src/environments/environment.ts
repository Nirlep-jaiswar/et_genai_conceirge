export const environment = {
  production: false,
  // Add your Anthropic API key here for live AI responses
  // anthropicApiKey: 'sk-ant-...',
  // The AnthropicService reads this if you inject it via HTTP headers
  // For production, proxy through your backend to keep the key secure
  useRealAI: false,
};
