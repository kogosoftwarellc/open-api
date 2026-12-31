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
    body: [{ name: 'a' }],
    headers: {
      'content-type': 'application/json',
    },
  },
};
