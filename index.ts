// Interface for all models
interface ProviderResponse {
  content: string;
  tokens: { input: number; output: number };
}

export class ProviderGateway {
  async sendMessage(modelType: 'claude' | 'gpt' | 'gemini' | 'codex', prompt: string): Promise<ProviderResponse> {
    // Yahan fallback logic aayega (Agar GPT down hai -> switch to Claude)
    // Server-side environment variables use karega
    const apiKey = process.env[`${modelType.toUpperCase()}_API_KEY`];
    // Implementation logic...
    return { content: "...", tokens: { input: 0, output: 0 } };
  }
}