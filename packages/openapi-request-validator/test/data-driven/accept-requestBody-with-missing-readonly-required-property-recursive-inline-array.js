module.exports = {
  validateArgs: {
    requestBody: {
      content: {
        'application/json': {
          schema: {
            $ref: '#/components/schemas/Node',
          },
        },
      },
    },
    componentSchemas: {
      Node: {
        type: 'object',
        required: ['children'],
        properties: {
          children: {
            type: 'array',
            items: {
              oneOf: [
                { $ref: '#/components/schemas/Node' },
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
  },
  request: {
    body: { children: [{ children: [] }, { name: 'a' }] },
    headers: {
      'content-type': 'application/json',
    },
  },
};
