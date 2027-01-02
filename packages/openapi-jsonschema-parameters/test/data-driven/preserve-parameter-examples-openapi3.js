module.exports = {
  parameters: [
    {
      in: 'query',
      name: 'zero',
      schema: { type: 'number', example: 12 },
      example: 0,
    },
    { in: 'query', name: 'negative', schema: { type: 'number' }, example: -37 },
    {
      in: 'query',
      name: 'large',
      schema: { type: 'number' },
      example: 1000000,
    },
    { in: 'query', name: 'off', schema: { type: 'boolean' }, example: false },
    { in: 'query', name: 'on', schema: { type: 'boolean' }, example: true },
    { in: 'query', name: 'empty', schema: { type: 'string' }, example: '' },
    {
      in: 'query',
      name: 'list',
      schema: { type: 'array', items: { type: 'string' } },
      example: [],
    },
    { in: 'query', name: 'object', schema: { type: 'object' }, example: {} },
    {
      in: 'query',
      name: 'nullable',
      schema: { type: 'string', nullable: true },
      example: null,
    },
    {
      in: 'query',
      name: 'schemaExample',
      schema: { type: 'number', example: 0 },
    },
    { in: 'query', name: 'any', schema: true, example: 42 },
    { in: 'query', name: 'absent', schema: { type: 'string' } },
  ],
  outputSchema: {
    query: {
      properties: {
        zero: { type: 'number', example: 0 },
        negative: { type: 'number', example: -37 },
        large: { type: 'number', example: 1000000 },
        off: { type: 'boolean', example: false },
        on: { type: 'boolean', example: true },
        empty: { type: 'string', example: '' },
        list: { type: 'array', items: { type: 'string' }, example: [] },
        object: { type: 'object', example: {} },
        nullable: {
          anyOf: [{ type: 'string' }, { type: 'null' }],
          example: null,
        },
        schemaExample: { type: 'number', example: 0 },
        any: true,
        absent: { type: 'string' },
      },
      required: [],
    },
  },
};
