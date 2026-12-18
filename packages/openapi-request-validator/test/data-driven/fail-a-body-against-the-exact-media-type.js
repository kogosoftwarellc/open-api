module.exports = {
  validateArgs: {
    parameters: [],
    requestBody: {
      content: {
        'application/json-patch+json': {
          schema: {
            type: 'array',
          },
        },
        'application/json': {
          schema: {
            type: 'object',
          },
        },
      },
    },
  },
  request: {
    headers: {
      'content-type': 'application/json',
    },
    body: [],
  },
  expectedError: {
    status: 400,
    errors: [
      {
        errorCode: 'type.openapi.requestValidation',
        location: 'body',
        message: 'must be object',
      },
    ],
  },
};
