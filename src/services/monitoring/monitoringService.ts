import { isAiConfigured, isMonitoringConfigured } from '../../config/env';
import type { SystemTelemetrySnapshot } from '../../types/models';

export const monitoringService = {
  isConfigured(): boolean {
    return isMonitoringConfigured();
  },

  /**
   * Trả về dữ liệu đo đạc minh họa có gắn nhãn rõ ràng cho đến khi
   * VITE_MONITORING_API_ENDPOINT được cấu hình.
   */
  async getSnapshot(range: '1h' | '6h' | '24h' = '6h'): Promise<SystemTelemetrySnapshot> {
    const multiplier = range === '1h' ? 0.92 : range === '24h' ? 1.06 : 1;
    const labels =
      range === '1h'
        ? ['-60p', '-50p', '-40p', '-30p', '-20p', '-10p', 'Hiện tại']
        : range === '24h'
          ? ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', 'Hiện tại']
          : ['-6g', '-5g', '-4g', '-3g', '-2g', '-1g', 'Hiện tại'];

    const baseCpu = [28, 34, 41, 36, 48, 39, 32];
    const baseGpu = [14, 18, 22, 16, 42, 24, 18];
    const baseRam = [52, 54, 57, 56, 61, 59, 55];
    const baseNet = [18, 42, 26, 64, 38, 51, 29];

    return {
      isDemonstrationData: true,
      capturedAt: new Date().toISOString(),
      cpuPercent: Math.min(99, Math.round(32 * multiplier)),
      gpuPercent: Math.min(99, Math.round(18 * multiplier)),
      ramUsedGb: Number((17.6 * multiplier).toFixed(1)),
      ramTotalGb: 32,
      storageUsedTb: 1.4,
      storageTotalTb: 4.0,
      networkDownMbps: Math.round(124 * multiplier),
      networkUpMbps: Math.round(38 * multiplier),
      serverStatus: 'Chế độ chờ (Minh họa)',
      aiServiceStatus: isAiConfigured() ? 'Chưa cấu hình' : 'Chưa cấu hình',
      history: labels.map((time, idx) => ({
        time,
        cpu: Math.min(99, Math.round(baseCpu[idx] * multiplier)),
        gpu: Math.min(99, Math.round(baseGpu[idx] * multiplier)),
        ram: Math.min(99, Math.round(baseRam[idx] * multiplier)),
        network: Math.min(120, Math.round(baseNet[idx] * multiplier)),
      })),
    };
  },
};
