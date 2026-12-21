module.exports = {
  constructorArgs: {
    responses: {
      200: {
        content: {
          'application/json': {
            schema: {
              type: 'object',
              properties: {
                a: { type: 'string' },
                c: { type: 'string', writeOnly: true },
                d: { type: 'string', writeOnly: true },
              },
              required: ['a', 'c'],
            },
          },
        },
      },
    },
  },

  inputStatusCode: 200,
  inputResponseBody: { a: 'x' },

  expectedValidationError: void 0,
};
