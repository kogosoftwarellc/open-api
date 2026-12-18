module.exports = {
  constructorArgs: {
    responses: {
      200: {
        schema: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              pattern: '^\\p{Lu}+$',
            },
          },
        },
      },
    },

    definitions: null,
  },

  inputStatusCode: 200,
  inputResponseBody: { name: 'ÉCOLE' },

  expectedValidationError: void 0,
};
