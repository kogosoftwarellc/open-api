import { expect } from 'chai';
import * as path from 'path';
import OpenapiFramework from '../../../';

describe(path.basename(__dirname), () => {
  it('should keep parameters that share a name but not a location', async () => {
    const framework = new OpenapiFramework({
      apiDoc: {
        openapi: '3.0.0',
        info: { title: 'test', version: '1.0' },
        paths: {},
      },
      featureType: 'middleware',
      name: 'some-framework',
      paths: path.resolve(__dirname, 'paths'),
    });
    let parameters;
    await framework.initialize({
      visitOperation(ctx) {
        parameters = ctx.methodParameters.map((p) => `${p.in}:${p.name}`);
      },
    });
    expect(parameters).to.eql(['query:id', 'header:id']);
  });

  it('should let an operation parameter replace a path item parameter of the same name and location', async () => {
    const framework = new OpenapiFramework({
      apiDoc: {
        openapi: '3.0.0',
        info: { title: 'test', version: '1.0' },
        paths: {},
      },
      featureType: 'middleware',
      name: 'some-framework',
      paths: [
        {
          path: '/thing',
          module: {
            parameters: [
              { name: 'id', in: 'query', schema: { type: 'string' } },
              { name: 'id', in: 'header', schema: { type: 'string' } },
            ],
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
                ],
                responses: { default: { description: 'ok' } },
              },
            }),
          },
        },
      ],
    });
    let parameters;
    await framework.initialize({
      visitOperation(ctx) {
        parameters = ctx.methodParameters.map(
          (p) => `${p.in}:${p.name}:${p.schema.type}`
        );
      },
    });
    expect(parameters).to.eql(['header:id:string', 'query:id:integer']);
  });
});
