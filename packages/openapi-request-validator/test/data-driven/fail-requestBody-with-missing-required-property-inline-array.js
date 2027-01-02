module.exports = {
  validateArgs: {
    requestBody: {
      content: {
        'application/json': {
          schema: {
            type: 'array',
            items: {
              type: 'object',
              required: ['id', 'name'],
              properties: {
                id: { type: 'integer', readOnly: true },
                name: { type: 'string' },
              },
            },
          },
        },
      },
    },
  },
  request: {
    body: [{}],
    headers: {
      'content-type': 'application/json',
    },
  },
  expectedError: {
    status: 400,
    errors: [
      {
        path: '0.name',
        errorCode: 'required.openapi.requestValidation',
        message: "must have required property 'name'",
        location: 'body',
      },
    ],
  },
};
