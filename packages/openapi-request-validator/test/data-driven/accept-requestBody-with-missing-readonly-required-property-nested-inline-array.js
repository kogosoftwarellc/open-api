module.exports = {
  validateArgs: {
    requestBody: {
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              groups: {
                type: 'array',
                items: {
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
      },
    },
  },
  request: {
    body: { groups: [[{ name: 'a' }]] },
    headers: {
      'content-type': 'application/json',
    },
  },
};
