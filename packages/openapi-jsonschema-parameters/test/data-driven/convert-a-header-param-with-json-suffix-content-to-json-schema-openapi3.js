module.exports = {
  parameters: [
    {
      in: 'header',
      name: 'X-Filter',
      content: {
        'application/vnd.example+json; charset=utf-8': {
          schema: { type: 'array', items: { type: 'integer' } },
        },
      },
    },
  ],
  outputSchema: {
    headers: {
      properties: {
        'X-Filter': { type: 'array', items: { type: 'integer' } },
      },
      required: [],
    },
  },
};
