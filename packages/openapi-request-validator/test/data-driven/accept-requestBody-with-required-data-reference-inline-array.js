module.exports = {
  validateArgs: {
    ajvOptions: { $data: true },
    requestBody: {
      content: {
        'application/json': {
          schema: {
            type: 'array',
            items: {
              type: 'object',
              required: { $data: '0/fields' },
              properties: {
                fields: { type: 'array', items: { type: 'string' } },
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
    body: [{ fields: ['name'], name: 'a' }],
    headers: {
      'content-type': 'application/json',
    },
  },
};
