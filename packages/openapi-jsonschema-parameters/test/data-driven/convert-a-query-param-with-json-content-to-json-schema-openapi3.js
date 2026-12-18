module.exports = {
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
              color: { type: 'string', nullable: true },
            },
          },
        },
      },
    },
  ],
  outputSchema: {
    query: {
      properties: {
        filter: {
          type: 'object',
          required: ['color'],
          properties: {
            color: { anyOf: [{ type: 'string' }, { type: 'null' }] },
          },
        },
      },
      required: ['filter'],
    },
  },
};
