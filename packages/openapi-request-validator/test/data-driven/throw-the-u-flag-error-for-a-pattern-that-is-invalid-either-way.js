module.exports = {
  validateArgs: {
    parameters: [
      {
        in: 'query',
        name: 'foo',
        type: 'string',
        pattern: '(',
      },
    ],
    schemas: null,
  },
  constructorError: /\/\(\/u: Unterminated group/,
};
