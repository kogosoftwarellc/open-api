module.exports = {
  validateArgs: {
    requestBody: {
      content: {
        'application/json': {
          schema: {
            $ref: '#/components/schemas/Body',
            properties: {
              id: { type: 'integer', readOnly: true },
            },
            required: ['id'],
          },
        },
      },
    },
    componentSchemas: {
      Body: { required: ['name'] },
    },
  },
  request: {
    body: { name: 'example' },
    headers: { 'content-type': 'application/json' },
  },
};
