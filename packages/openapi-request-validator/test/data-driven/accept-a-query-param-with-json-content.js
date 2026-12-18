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
    query: { filter: '{"color":"black"}' },
  },
};
