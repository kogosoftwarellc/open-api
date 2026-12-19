module.exports = {
  validateArgs: {
    parameters: [
      {
        in: 'header',
        name: 'X-Ids',
        required: true,
        content: {
          'application/json': {
            schema: { type: 'array', items: { type: 'integer' } },
          },
        },
      },
    ],
  },
  request: {
    headers: { 'x-ids': '[1,"two"]' },
  },
  expectedError: {
    status: 400,
    errors: [
      {
        path: 'x-ids.1',
        errorCode: 'type.openapi.requestValidation',
        message: 'must be integer',
        location: 'headers',
      },
    ],
  },
};
