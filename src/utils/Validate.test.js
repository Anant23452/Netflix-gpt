import { checkValidaData } from './Validate';

test('sign-in does not require a name field that is not rendered', () => {
  expect(checkValidaData('demo@example.com', 'Demo123!', undefined, { requireName: false })).toBeNull();
});

test('signup requires a name and accepts Unicode letters and punctuation', () => {
  expect(checkValidaData('demo@example.com', 'Demo123!', '')).toMatch(/name/);
  expect(checkValidaData('demo@example.com', 'Demo123!', "José O'Connor")).toBeNull();
});

test('rejects malformed email and passwords without the stated requirements', () => {
  expect(checkValidaData('invalid', 'Demo123!', 'Demo')).toMatch(/email/);
  expect(checkValidaData('demo@example.com', 'short1', 'Demo')).toMatch(/Password/);
  expect(checkValidaData('demo@example.com', 'abcdefgh', 'Demo')).toMatch(/Password/);
  expect(checkValidaData('demo@example.com', '12345678', 'Demo')).toMatch(/Password/);
});

test('trims surrounding email whitespace without changing the password', () => {
  expect(checkValidaData('  demo@example.com  ', 'Demo123!', 'Demo')).toBeNull();
});
