module.exports = {
  GET: Object.assign(function get() {}, {
    apiDoc: {
      operationId: 'getThing',
      parameters: [
        {
          name: 'id',
          in: 'query',
          required: true,
          schema: { type: 'integer' },
        },
        {
          name: 'id',
          in: 'header',
          required: true,
          schema: { type: 'string' },
        },
      ],
      responses: { default: { description: 'ok' } },
    },
  }),
};
