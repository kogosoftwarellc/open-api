const properties = {
  id: { type: 'integer', readOnly: true },
  name: { type: 'string' },
};

module.exports = {
  validateArgs: {
    requestBody: {
      content: {
        'application/json': {
          schema: {
            type: 'array',
            items: {
              oneOf: [
                { type: 'object', required: ['id', 'name'], properties },
                { type: 'object', required: ['name'], properties },
              ],
            },
          },
        },
      },
    },
  },
  request: {
    body: [{ name: 'a' }],
    headers: {
      'content-type': 'application/json',
    },
  },
  expectedError: {
    status: 400,
    errors: [
      {
        path: '0',
        errorCode: 'oneOf.openapi.requestValidation',
        message: 'must match exactly one schema in oneOf',
        location: 'body',
      },
    ],
  },
};
