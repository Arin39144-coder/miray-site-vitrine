import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMirayManifest,
  MIRAY_SCENARIOS,
  resolveShortcutAction,
  validateContactForm,
} from './mirayLogic';

test('Alt + V toggles MIRAY regardless of current activation state', () => {
  assert.equal(
    resolveShortcutAction({ key: 'v', code: 'KeyV', altKey: true }, false),
    'TOGGLE_MIRAY'
  );
  assert.equal(
    resolveShortcutAction({ key: 'V', code: 'KeyV', altKey: true }, true),
    'TOGGLE_MIRAY'
  );
});

test('Space triggers action only when MIRAY is active and not inside form fields', () => {
  assert.equal(
    resolveShortcutAction({ key: ' ', code: 'Space', altKey: false }, false),
    'NONE'
  );
  assert.equal(
    resolveShortcutAction({ key: ' ', code: 'Space', altKey: false }, true),
    'RUN_SPACE_ACTION'
  );
  assert.equal(
    resolveShortcutAction(
      { key: ' ', code: 'Space', altKey: false, targetTagName: 'TEXTAREA' },
      true
    ),
    'NONE'
  );
});

test('validateContactForm rejects empty or invalid inputs and accepts valid data', () => {
  const invalid = validateContactForm({ name: 'A', email: 'bad-email', message: 'court' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Camille Laurent',
    email: 'camille@miray.app',
    message: 'Bonjour, je souhaite tester MIRAY sur notre équipe produit.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('MIRAY manifest includes Alt+V shortcut and all scenarios are populated', () => {
  const manifest = buildMirayManifest();
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.commands._execute_action.suggested_key.default, 'Alt+V');
  assert.ok(MIRAY_SCENARIOS.summary.aiResult.length > 0);
  assert.ok(MIRAY_SCENARIOS.guidance.aiResult.length > 0);
  assert.ok(MIRAY_SCENARIOS.extract.aiResult.length > 0);
});
