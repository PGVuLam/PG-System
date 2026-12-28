import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_UPLOAD_SIZE_BYTES,
  validateContactForm,
  validateKnowledgeInput,
  validateLoginForm,
  validateMediaUpload,
} from './validation';

test('validateLoginForm catches invalid email and short password', () => {
  const result = validateLoginForm('not-an-email', '123');
  assert.equal(result.valid, false);
  assert.ok(result.errors.email);
  assert.ok(result.errors.password);
  assert.equal(validateLoginForm('owner@example.com', 'secret123').valid, true);
});

test('validateContactForm requires valid fields and message length', () => {
  const bad = validateContactForm({ name: '', email: 'bad', subject: '', message: 'short' });
  assert.equal(bad.valid, false);
  assert.equal(Object.keys(bad.errors).length, 4);

  const ok = validateContactForm({
    name: 'Tester',
    email: 'tester@example.com',
    subject: 'Architecture question',
    message: 'Checking PG System foundation form validation.',
  });
  assert.equal(ok.valid, true);
});

test('validateKnowledgeInput rejects blank fields', () => {
  assert.equal(validateKnowledgeInput({ title: 'Hi', category: '', content: '' }).valid, false);
  assert.equal(
    validateKnowledgeInput({
      title: 'RLS Policy Notes',
      category: 'Security',
      content: 'Owner-only mutations enabled.',
    }).valid,
    true,
  );
});

test('validateMediaUpload enforces MIME types and size limits', () => {
  assert.equal(
    validateMediaUpload({ name: 'script.js', type: 'application/javascript', size: 100 }).valid,
    false,
  );
  assert.equal(
    validateMediaUpload({
      name: 'huge.png',
      type: 'image/png',
      size: MAX_UPLOAD_SIZE_BYTES + 1,
    }).valid,
    false,
  );
  assert.equal(
    validateMediaUpload({ name: 'bench.jpg', type: 'image/jpeg', size: 42000 }).valid,
    true,
  );
});
