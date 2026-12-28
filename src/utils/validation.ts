import type { ContactMessageInput } from '../types/models';

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/svg+xml',
]);

export const MAX_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateEmail(email: string): boolean {
  return EMAIL_PATTERN.test(email.trim());
}

export function validateLoginForm(email: string, password: string): ValidationResult {
  const errors: Record<string, string> = {};
  if (!email.trim()) {
    errors.email = 'Vui lòng nhập địa chỉ email.';
  } else if (!validateEmail(email)) {
    errors.email = 'Vui lòng nhập địa chỉ email hợp lệ.';
  }

  if (!password.trim()) {
    errors.password = 'Vui lòng nhập mật khẩu.';
  } else if (password.length < 6) {
    errors.password = 'Mật khẩu phải có ít nhất 6 ký tự.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateContactForm(input: ContactMessageInput): ValidationResult {
  const errors: Record<string, string> = {};
  if (!input.name.trim()) {
    errors.name = 'Vui lòng nhập họ tên.';
  }
  if (!input.email.trim()) {
    errors.email = 'Vui lòng nhập email.';
  } else if (!validateEmail(input.email)) {
    errors.email = 'Vui lòng nhập địa chỉ email hợp lệ.';
  }
  if (!input.subject.trim()) {
    errors.subject = 'Vui lòng nhập chủ đề.';
  }
  if (input.message.trim().length < 10) {
    errors.message = 'Nội dung tin nhắn phải có ít nhất 10 ký tự.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateKnowledgeInput(input: {
  title: string;
  category: string;
  content: string;
}): ValidationResult {
  const errors: Record<string, string> = {};
  if (input.title.trim().length < 3) {
    errors.title = 'Tiêu đề phải có ít nhất 3 ký tự.';
  }
  if (!input.category.trim()) {
    errors.category = 'Vui lòng nhập danh mục.';
  }
  if (input.content.trim().length < 5) {
    errors.content = 'Nội dung không được để trống.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateMediaUpload(file: {
  name: string;
  type: string;
  size: number;
}): { valid: boolean; error?: string } {
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    return {
      valid: false,
      error: 'Chỉ cho phép tải lên tệp hình ảnh JPEG, PNG, WebP, GIF hoặc SVG.',
    };
  }
  if (file.size <= 0) {
    return { valid: false, error: 'Tệp đã chọn có vẻ trống.' };
  }
  if (file.size > MAX_UPLOAD_SIZE_BYTES) {
    return { valid: false, error: 'Tệp vượt quá giới hạn tải lên 5 MB.' };
  }
  return { valid: true };
}
