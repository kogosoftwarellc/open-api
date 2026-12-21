import { expect } from 'chai';
import Sut from '../';

describe('defaults of objects and arrays', () => {
  const defaultsByLocation = [
    ['query', 'query'],
    ['header', 'headers'],
  ];

  for (const [where, key] of defaultsByLocation) {
    const name = where === 'header' ? 'x-foo' : 'foo';

    describe(`in ${where}`, () => {
      for (const style of ['parameter', 'schema']) {
        const wrap = (fields) =>
          style === 'parameter'
            ? { in: where, name, type: 'array', ...fields }
            : { in: where, name, schema: { type: 'array', ...fields } };

        it(`should not share an array default between requests (${style} default)`, () => {
          const sut = new Sut({ parameters: [wrap({ default: [1, [2]] })] });
          const first: any = { [key]: {} };
          const second: any = { [key]: {} };
          sut.handle(first);
          sut.handle(second);

          first[key][name].push(3);
          first[key][name][1].push(4);

          expect(first[key][name]).to.eql([1, [2, 4], 3]);
          expect(second[key][name]).to.eql([1, [2]]);

          const third: any = { [key]: {} };
          sut.handle(third);
          expect(third[key][name]).to.eql([1, [2]]);
        });

        it(`should not share an object default between requests (${style} default)`, () => {
          const sut = new Sut({
            parameters: [
              wrap({ type: 'object', default: { a: 1, b: { c: [1] } } }),
            ],
          });
          const first: any = { [key]: {} };
          const second: any = { [key]: {} };
          sut.handle(first);
          sut.handle(second);

          first[key][name].a = 2;
          first[key][name].b.c.push(2);

          expect(second[key][name]).to.eql({ a: 1, b: { c: [1] } });
        });
      }

      it('should not change the default of the parameter', () => {
        const parameter = { in: where, name, type: 'array', default: [1] };
        const sut = new Sut({ parameters: [parameter] });
        const request: any = { [key]: {} };
        sut.handle(request);
        request[key][name].push(2);
        expect(parameter.default).to.eql([1]);
      });

      it('should keep a value of the request', () => {
        const sut = new Sut({
          parameters: [{ in: where, name, type: 'array', default: [1] }],
        });
        const value = [5];
        const request = { [key]: { [name]: value } };
        sut.handle(request);
        expect(request[key][name]).to.equal(value);
        expect(value).to.eql([5]);
      });

      it('should set primitive, null and falsy defaults as they are', () => {
        const defaults = {
          s: 'text',
          e: '',
          z: 0,
          n: 5.5,
          f: false,
          t: true,
          nul: null,
        };
        const sut = new Sut({
          parameters: Object.keys(defaults).map((paramName) => ({
            in: where,
            name: paramName,
            type: 'string',
            default: defaults[paramName],
          })),
        });
        const request: any = { [key]: {} };
        sut.handle(request);
        expect(request[key]).to.eql(defaults);
        expect(request[key].nul).to.equal(null);
      });

      it('should copy empty arrays and objects', () => {
        const sut = new Sut({
          parameters: [
            { in: where, name: 'a', type: 'array', default: [] },
            { in: where, name: 'o', type: 'object', default: {} },
          ],
        });
        const first: any = { [key]: {} };
        const second: any = { [key]: {} };
        sut.handle(first);
        sut.handle(second);
        expect(first[key].a).to.eql([]);
        expect(first[key].o).to.eql({});
        expect(first[key].a).to.not.equal(second[key].a);
        expect(first[key].o).to.not.equal(second[key].o);
      });
    });
  }

  it('should keep a __proto__ key of an object default as an own property', () => {
    const value = JSON.parse('{"__proto__": {"polluted": 1}, "a": 1}');
    const sut = new Sut({
      parameters: [
        { in: 'query', name: 'foo', type: 'string', default: value },
      ],
    });
    const request: any = { query: {} };
    sut.handle(request);

    const copy = request.query.foo;
    expect(copy).to.not.equal(value);
    expect(Object.keys(copy)).to.eql(['__proto__', 'a']);
    expect(Object.getPrototypeOf(copy)).to.equal(Object.prototype);
    expect(copy.polluted).to.equal(undefined);
    expect(({} as any).polluted).to.equal(undefined);
  });
});
