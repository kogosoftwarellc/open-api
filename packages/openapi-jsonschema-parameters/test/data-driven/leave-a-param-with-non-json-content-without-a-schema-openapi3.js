module.exports = {
  parameters: [
    {
      in: 'query',
      name: 'note',
      content: {
        'text/plain': {
          schema: { type: 'string', maxLength: 3 },
        },
      },
    },
  ],
  outputSchema: {
    query: {
      properties: {
        note: {},
      },
      required: [],
    },
  },
};
