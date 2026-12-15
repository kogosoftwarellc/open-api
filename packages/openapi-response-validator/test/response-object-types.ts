import { expect } from 'chai';
import { OpenAPIV2, OpenAPIV3 } from 'openapi-types';
import OpenAPIResponseValidator from '../';

describe('responses typed with openapi-types', () => {
  it('should accept OpenAPI 3 response objects', () => {
    const responses: { [code: string]: OpenAPIV3.ResponseObject } = {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: { type: 'object', required: ['id'] },
          },
        },
      },
      '204': { description: 'No Content' },
    };
    const validator = new OpenAPIResponseValidator({ responses });

    expect(validator.validateResponse('200', { id: 1 })).to.equal(undefined);
    expect(validator.validateResponse('200', {})).to.have.property('errors');
  });

  it('should accept Swagger 2.0 response objects', () => {
    const responses: { [code: string]: OpenAPIV2.ResponseObject } = {
      '200': {
        description: 'OK',
        schema: { type: 'object', required: ['id'] },
      },
    };
    const validator = new OpenAPIResponseValidator({ responses });

    expect(validator.validateResponse('200', { id: 1 })).to.equal(undefined);
    expect(validator.validateResponse('200', {})).to.have.property('errors');
  });
});
