module.exports = {
  validateArgs: {
    parameters: [],
    requestBody: {
      content: {
        'application/json': {
          schema: {
            properties: {
              email: {
                type: 'string',
                pattern: '^[\\w\\-\\.]+\\@[\\w\\-]+\\.\\w+$',
              },
            },
          },
        },
      },
    },
  },
  request: {
    body: {
      email: 'john.doe',
    },
    headers: {
      'content-type': 'application/json',
    },
  },
  expectedError: {
    status: 400,
    errors: [
      {
        errorCode: 'pattern.openapi.requestValidation',
        message: 'must match pattern "^[\\w\\-\\.]+\\@[\\w\\-]+\\.\\w+$"',
        location: 'body',
        path: 'email',
      },
    ],
  },
};
