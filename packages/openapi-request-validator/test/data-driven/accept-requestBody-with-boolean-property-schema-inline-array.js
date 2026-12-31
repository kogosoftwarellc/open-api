module.exports = {
  validateArgs: {
    requestBody: {
      content: {
        'application/json': {
          schema: {
            type: 'array',
            items: {
              type: 'object',
              required: ['name'],
              properties: {
                name: true,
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
