import { APP_CONFIG, isAiConfigured } from '../../config/env';
import type { AiChatMessage } from '../../types/models';

export interface AiModelOption {
  id: string;
  label: string;
  provider: string;
  description: string;
}

export const AVAILABLE_AI_MODELS: AiModelOption[] = [
  {
    id: 'server-default',
    label: 'Mặc định máy chủ (Chưa cấu hình)',
    provider: 'Proxy API',
    description: 'Chuyển tiếp yêu cầu qua endpoint backend bảo mật được cấu hình bởi VITE_AI_API_ENDPOINT.',
  },
  {
    id: 'local-inference',
    label: 'Nút suy luận cục bộ (Dự kiến)',
    provider: 'Tự lưu trữ',
    description: 'Dành cho việc vận hành mô hình AI trên máy chủ tại nhà mà không cần đổi giao diện.',
  },
];

export interface AiServiceResponse {
  configured: boolean;
  message?: AiChatMessage;
  error?: string;
}

export const aiService = {
  isConfigured(): boolean {
    return isAiConfigured();
  },

  async sendMessage(prompt: string, modelId: string): Promise<AiServiceResponse> {
    if (!prompt.trim()) {
      return { configured: isAiConfigured(), error: 'Tin nhắn không được để trống.' };
    }

    if (!isAiConfigured()) {
      return {
        configured: false,
        error:
          'Tích hợp AI chưa được cấu hình. Hãy thiết lập VITE_AI_API_ENDPOINT trỏ tới một proxy máy chủ bảo mật trước khi gửi tin nhắn. Hệ thống không tạo câu trả lời giả lập.',
      };
    }

    const response = await fetch(APP_CONFIG.aiApiEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, modelId }),
    });

    if (!response.ok) {
      return {
        configured: true,
        error: `AI proxy phản hồi với mã trạng thái ${response.status}.`,
      };
    }

    const payload = (await response.json()) as { reply?: string };
    return {
      configured: true,
      message: {
        id: `ai-${crypto.randomUUID().slice(0, 8)}`,
        role: 'assistant',
        content: payload.reply ?? '',
        model: modelId,
        timestamp: new Date().toISOString(),
      },
    };
  },
};
