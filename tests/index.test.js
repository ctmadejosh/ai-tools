const { greet } = require('../src/index');

test('greet returns greeting', () => {
  expect(greet('Alice')).toBe('Hello, Alice!');
});
