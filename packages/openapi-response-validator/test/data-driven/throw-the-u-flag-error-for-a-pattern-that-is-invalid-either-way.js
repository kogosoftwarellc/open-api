module.exports = {
  constructorArgs: {
    responses: {
      200: {
        schema: {
          type: 'object',
          properties: {
            foo: {
              type: 'string',
              pattern: '(',
            },
          },
        },
      },
    },

    definitions: null,
  },

  constructorError: /\/\(\/u: Unterminated group/,
};
