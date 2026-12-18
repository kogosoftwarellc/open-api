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
    ajvOptions: {
      unicodeRegExp: false,
    },
  },
  constructorError: /\/\(\/: Unterminated group/,
};
