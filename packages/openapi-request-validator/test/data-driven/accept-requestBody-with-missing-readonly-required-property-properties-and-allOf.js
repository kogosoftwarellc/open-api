module.exports = {
  validateArgs: {
    requestBody: {
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              label: { type: 'string' },
            },
            allOf: [
              {
                type: 'object',
                required: ['id', 'name'],
                properties: {
                  id: { type: 'integer', readOnly: true },
                  name: { type: 'string' },
                },
              },
            ],
          },
        },
      },
    },
  },
  request: {
    body: { label: 'example', name: 'a' },
    headers: {
      'content-type': 'application/json',
    },
  },
};
