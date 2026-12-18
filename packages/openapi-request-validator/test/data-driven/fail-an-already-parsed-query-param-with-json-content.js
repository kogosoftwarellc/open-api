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
    query: { filter: { type: 'test' } },
  },
  expectedError: {
    status: 400,
    errors: [
      {
        path: 'filter.color',
        errorCode: 'required.openapi.requestValidation',
        message: "must have required property 'color'",
        location: 'query',
      },
    ],
  },
};
