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
  inputResponseBody: { email: 'john.doe' },

  expectedValidationError: {
    message: 'The response was not valid.',
    errors: [
      {
        path: 'email',
        errorCode: 'pattern.openapi.responseValidation',
        message: 'must match pattern "^[\\w\\-\\.]+\\@[\\w\\-]+\\.\\w+$"',
      },
    ],
  },
};
