import { OpenAPI, OpenAPIV2, OpenAPIV3 } from 'openapi-types';
interface DefaultMap {
  [paramName: string]: any;
}

export interface IOpenAPIDefaultSetter {
  handle(request: OpenAPI.Request): void;
}

export interface OpenAPIDefaultSetterArgs {
  loggingKey?: string;
  parameters: OpenAPIV2.ParameterObject[] | OpenAPIV3.ParameterObject[];
}

export default class OpenAPIDefaultSetter implements IOpenAPIDefaultSetter {
  private headersDefaults: DefaultMap;
  private queryDefaults: DefaultMap;

  constructor(args: OpenAPIDefaultSetterArgs) {
    const loggingKey = args && args.loggingKey ? args.loggingKey + ': ' : '';
    if (!args) {
      throw new Error(loggingKey + 'missing args argument');
    }

    if (!Array.isArray(args.parameters)) {
      throw new Error(loggingKey + 'args.parameters must be an Array');
    }

    this.headersDefaults = getDefaults('header', args.parameters);
    this.queryDefaults = getDefaults('query', args.parameters);
  }

  public handle(request: OpenAPI.Request): void {
    if (request.headers && this.headersDefaults) {
      setDefaults(request.headers, this.headersDefaults);
    }

    if (request.query && this.queryDefaults) {
      setDefaults(request.query, this.queryDefaults);
    }
  }
}

function byLocation(location: string) {
  return (param: OpenAPIV3.ParameterObject | OpenAPIV2.ParameterObject) => {
    return param.in === location;
  };
}

function hasSchema<T extends object>(obj: T): obj is T & { schema: any } {
  return 'schema' in obj;
}

function resolveDefaultValue(
  parameter: OpenAPIV3.ParameterObject | OpenAPIV2.ParameterObject
) {
  if ('default' in parameter) {
    return parameter.default;
  }

  if (hasSchema(parameter)) {
    return parameter.schema && parameter.schema.default;
  }

  return undefined;
}

function resolveName(
  parameter: OpenAPIV3.ParameterObject | OpenAPIV2.ParameterObject
): string {
  if (parameter.in === 'header') {
    return parameter.name.toLowerCase();
  }
  return parameter.name;
}

function getDefaults(
  location: string,
  parameters: (OpenAPIV3.ParameterObject | OpenAPIV2.ParameterObject)[]
): DefaultMap {
  const defaults = parameters
    .filter(byLocation(location))
    .reduce((result, param) => {
      const name = resolveName(param);

      const defaultValue = resolveDefaultValue(param);
      if (defaultValue === undefined) {
        return result;
      }

      return { ...result, [name]: defaultValue };
    }, {});

  return Object.keys(defaults).length ? defaults : undefined;
}

function setDefaults(obj: object, defaults: DefaultMap) {
  for (const name in defaults) {
    if (!(name in obj)) {
      obj[name] = cloneDefault(defaults[name]);
    }
  }
}

// Defaults are shared by every request, so objects and arrays are copied to
// keep a request from changing the default of the next one.
function cloneDefault(value: any): any {
  if (Array.isArray(value)) {
    return value.map(cloneDefault);
  }

  if (value !== null && typeof value === 'object' && isPlainObject(value)) {
    const copy = Object.create(Object.getPrototypeOf(value));
    for (const key of Object.keys(value)) {
      // defineProperty keeps a key like `__proto__` an own property of the copy
      Object.defineProperty(copy, key, {
        value: cloneDefault(value[key]),
        enumerable: true,
        writable: true,
        configurable: true,
      });
    }
    return copy;
  }

  return value;
}

function isPlainObject(value: object): boolean {
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}
