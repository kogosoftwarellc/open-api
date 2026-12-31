module.exports = {
  validateArgs: {
    requestBody: {
      content: {
        'application/json': {
          schema: {
            type: 'object',
            additionalProperties: {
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
    body: { entry: { name: 'a' } },
    headers: {
      'content-type': 'application/json',
    },
  },
};
