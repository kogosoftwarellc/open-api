module.exports = {
  validateArgs: {
    parameters: [
      {
        in: 'query',
        name: 'filter',
        required: true,
        content: {
          'application/json': {
            schema: {
              type: 'object',
              required: ['color'],
              properties: {
                color: { type: 'string', pattern: '^(black|white)$' },
              },
            },
          },
        },
      },
    ],
  },
  request: {
    headers: {},
    query: { filter: 'not json' },
  },
  expectedError: {
    status: 400,
    errors: [
      {
        path: 'filter',
        errorCode: 'type.openapi.requestValidation',
        message: 'must be object',
        location: 'query',
      },
    ],
  },
};
