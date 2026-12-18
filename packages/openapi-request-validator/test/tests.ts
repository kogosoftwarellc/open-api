const expect = require('chai').expect;
import Sut from '../';

describe(require('../package.json').name, () => {
  it('should not modify the input parameters', () => {
    const initialArguments = createArguments();
    /* tslint:disable:no-unused-expression */
    // @ts-ignore
    new Sut(initialArguments);
    expect(initialArguments).to.eql(createArguments());
  });
  it('should leave a JSON content parameter as the string it was sent as', () => {
    const validator = new Sut({
      parameters: [
        {
          in: 'query',
          name: 'filter',
          content: {
            'application/json': { schema: { type: 'object' } },
          },
        },
        {
          in: 'query',
          name: 'limit',
          schema: { type: 'integer', default: 10 },
        },
      ],
    });
    const request = { headers: {}, query: { filter: '{"color":"black"}' } };

    expect(validator.validateRequest(request)).to.equal(undefined);
    expect(request.query).to.eql({ filter: '{"color":"black"}', limit: 10 });
  });
  it('should accept a logger', () => {
    /* tslint:disable:no-unused-expression */
    // @ts-ignore
    new Sut({ logger: console, schemas: [{}] });
  });

  function createArguments() {
    return {
      parameters: [
        {
          in: 'body',
          name: 'User',
          schema: {
            $ref: '#/definitions/User',
          },
        },
      ],

      schemas: {
        User: {
          properties: {
            name: {
              type: 'string',
            },
          },
        },
      },
    };
  }
});
