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
                b: { type: 'string' },
                c: { type: 'string', writeOnly: true },
                d: { type: 'string', writeOnly: true },
              },
              required: ['a', 'b'],
            },
          },
        },
      },
    },
  },

  inputStatusCode: 200,
  inputResponseBody: {},

  expectedValidationError: {
    message: 'The response was not valid.',
    errors: [
      {
        path: 'response',
        errorCode: 'required.openapi.responseValidation',
        message: "must have required property 'a'",
      },
      {
        path: 'response',
        errorCode: 'required.openapi.responseValidation',
        message: "must have required property 'b'",
      },
    ],
  },
};
