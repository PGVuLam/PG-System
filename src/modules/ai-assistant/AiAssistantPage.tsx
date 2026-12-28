import { useState, type FormEvent } from 'react';
import { AlertCircle, Bot, Send } from 'lucide-react';
import { ModeNotice } from '../../components/shared/ModeNotice';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Select } from '../../components/ui/FormControls';
import { SectionHeader } from '../../components/ui/States';
import { aiService, AVAILABLE_AI_MODELS } from '../../services/ai/aiService';
import type { AiChatMessage } from '../../types/models';

export function AiAssistantPage() {
  const configured = aiService.isConfigured();
  const [selectedModel, setSelectedModel] = useState(AVAILABLE_AI_MODELS[0].id);
  const [prompt, setPrompt] = useState('');
  const [messages, setMessages] = useState<AiChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSend = async (e: FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    const userMsg: AiChatMessage = {
      id: `u-${crypto.randomUUID().slice(0, 8)}`,
      role: 'user',
      content: prompt.trim(),
      timestamp: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setPrompt('');
    setError(null);
    setLoading(true);

    try {
      const response = await aiService.sendMessage(userMsg.content, selectedModel);
      if (response.error) {
        setError(response.error);
      } else if (response.message) {
        setMessages((prev) => [...prev, response.message!]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Yêu cầu thất bại.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        kicker="Giao diện tích hợp tương lai"
        title="Trợ lý AI"
        description="Giao diện hội thoại sạch được tách biệt sau lớp proxy aiService độc lập. Không lưu khóa API trong mã trình duyệt."
      />

      {!configured && (
        <ModeNotice
          title="Chưa cấu hình tích hợp"
          description="Hãy thiết lập VITE_AI_API_ENDPOINT trỏ tới một proxy máy chủ bảo mật để bật phản hồi thực tế. Giao diện này không giả lập câu trả lời AI khi chưa cấu hình."
        />
      )}

      <Card className="flex min-h-[520px] flex-col overflow-hidden">
        <div className="flex flex-col gap-3 border-b border-[var(--pg-border)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <Bot className="h-4 w-4 text-[var(--pg-accent-cyan)]" aria-hidden="true" />
            <span className="text-sm font-medium text-[var(--pg-text-primary)]">
              Khung hội thoại
            </span>
          </div>
          <Select
            id="ai-model-select"
            aria-label="Chọn cấu hình mô hình AI"
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="sm:w-72"
          >
            {AVAILABLE_AI_MODELS.map((model) => (
              <option key={model.id} value={model.id}>
                {model.label}
              </option>
            ))}
          </Select>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto p-6">
          {messages.length === 0 ? (
            <div className="flex h-full min-h-[260px] flex-col items-center justify-center text-center">
              <Bot className="mb-3 h-8 w-8 text-[var(--pg-text-muted)]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[var(--pg-text-primary)]">
                {configured ? 'Sẵn sàng nhận yêu cầu' : 'Chưa kết nối AI proxy'}
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-[var(--pg-text-secondary)]">
                {configured
                  ? 'Tin nhắn sẽ được chuyển tiếp qua endpoint máy chủ đã cấu hình.'
                  : 'Gửi tin nhắn sẽ hiển thị đúng trạng thái lỗi chưa cấu hình thay vì tự tạo câu trả lời giả lập.'}
              </p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-2xl rounded-lg border px-4 py-3 text-sm ${
                  msg.role === 'user'
                    ? 'ml-auto border-[var(--pg-border-strong)] bg-[var(--pg-bg-elevated)] text-[var(--pg-text-primary)]'
                    : 'border-[var(--pg-border)] bg-[var(--pg-bg-primary)] text-[var(--pg-text-secondary)]'
                }`}
              >
                <p className="mb-1 text-xs font-medium text-[var(--pg-text-muted)]">
                  {msg.role === 'user' ? 'Bạn' : 'Trợ lý'}
                </p>
                <p className="whitespace-pre-line">{msg.content}</p>
              </div>
            ))
          )}

          {loading && (
            <p className="text-xs text-[var(--pg-text-secondary)]">Đang gửi yêu cầu tới proxy...</p>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-lg border border-red-500/35 bg-red-500/10 px-4 py-3 text-sm text-red-200"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}
        </div>

        <form
          onSubmit={handleSend}
          className="flex items-end gap-3 border-t border-[var(--pg-border)] p-4"
        >
          <div className="flex-1">
            <label htmlFor="ai-prompt-input" className="sr-only">
              Nội dung tin nhắn
            </label>
            <input
              id="ai-prompt-input"
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Nhập câu hỏi để kiểm tra giao diện dịch vụ AI..."
              className="min-h-[42px] w-full rounded-md border border-[var(--pg-border)] bg-[var(--pg-bg-primary)] px-3.5 py-2 text-sm text-[var(--pg-text-primary)] placeholder:text-[var(--pg-text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pg-accent-primary)]"
            />
          </div>
          <Button type="submit" disabled={loading || !prompt.trim()}>
            <Send className="h-4 w-4" aria-hidden="true" />
            Gửi
          </Button>
        </form>
      </Card>
    </div>
  );
}
