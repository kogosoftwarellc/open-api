module.exports = {
  constructorArgs: {
    responses: {
      200: {
        schema: {
          type: 'object',
          properties: {
            email: {
              type: 'string',
              pattern: '^[\\w\\-\\.]+\\@[\\w\\-]+\\.\\w+$',
            },
          },
        },
      },
    },

    definitions: null,
  },

  inputStatusCode: 200,
  inputResponseBody: { email: 'john.doe@example.com' },

  expectedValidationError: void 0,
};
