/* tslint:disable:no-namespace no-empty-interface */
export namespace OpenAPI {
  export type SpecificationExtensionKey = `x-${string}`;
  export interface Extensible {
    [key: SpecificationExtensionKey]: unknown;
  }

  // OpenAPI extensions can be declared using generics
  // e.g.:
  // OpenAPI.Document<{
  //   'x-amazon-apigateway-integration': AWSAPITGatewayDefinition
  // }>
  export type Document<T extends {} = {}> =
    | OpenAPIV2.Document<T>
    | OpenAPIV3.Document<T>
    | OpenAPIV3_1.Document<T>
    | OpenAPIV3_2.Document<T>;
  export type Operation<T extends {} = {}> =
    | OpenAPIV2.OperationObject<T>
    | OpenAPIV3.OperationObject<T>
    | OpenAPIV3_1.OperationObject<T>
    | OpenAPIV3_2.OperationObject<T>;
  export type Parameter =
    | OpenAPIV3_2.ReferenceObject
    | OpenAPIV3_2.ParameterObject
    | OpenAPIV3_1.ReferenceObject
    | OpenAPIV3_1.ParameterObject
    | OpenAPIV3.ReferenceObject
    | OpenAPIV3.ParameterObject
    | OpenAPIV2.ReferenceObject
    | OpenAPIV2.Parameter;
  export type Parameters =
    | (OpenAPIV3_2.ReferenceObject | OpenAPIV3_2.ParameterObject)[]
    | (OpenAPIV3_1.ReferenceObject | OpenAPIV3_1.ParameterObject)[]
    | (OpenAPIV3.ReferenceObject | OpenAPIV3.ParameterObject)[]
    | (OpenAPIV2.ReferenceObject | OpenAPIV2.Parameter)[];

  export interface Request {
    body?: any;
    headers?: object;
    params?: object;
    query?: object;
  }
}

export namespace OpenAPIV3_2 {
  type Modify<T, R> = Omit<T, keyof R> & R;

  type OAuthFlowObject = {
    authorizationUrl?: string;
    deviceAuthorizationUrl?: string;
    tokenUrl?: string;
    refreshUrl?: string;
    scopes: {
      [scope: string]: string;
    };
  };

  type PathsWebhooksComponents<T extends {} = {}> = {
    paths: PathsObject<T>;
    webhooks: Record<string, PathItemObject | ReferenceObject>;
    components: ComponentsObject;
  };

  export type Document<T extends {} = {}> = Modify<
    Omit<OpenAPIV3_1.Document<T>, 'paths' | 'webhooks' | 'components' | 'tags'>,
    {
      paths?: PathsObject<T>;
      webhooks?: Record<string, PathItemObject | ReferenceObject>;
      components?: ComponentsObject;
      tags?: TagObject[];
    } & (
      | (Pick<PathsWebhooksComponents<T>, 'paths'> &
          Omit<Partial<PathsWebhooksComponents<T>>, 'paths'>)
      | (Pick<PathsWebhooksComponents<T>, 'webhooks'> &
          Omit<Partial<PathsWebhooksComponents<T>>, 'webhooks'>)
      | (Pick<PathsWebhooksComponents<T>, 'components'> &
          Omit<Partial<PathsWebhooksComponents<T>>, 'components'>)
    )
  >;

  export type InfoObject = OpenAPIV3_1.InfoObject;

  export type ContactObject = OpenAPIV3_1.ContactObject;

  export type LicenseObject = OpenAPIV3_1.LicenseObject;

  export type ServerObject = OpenAPIV3_1.ServerObject;

  export type ServerVariableObject = OpenAPIV3_1.ServerVariableObject;

  export type PathsObject<T extends {} = {}, P extends {} = {}> = Record<
    string,
    (PathItemObject<T> & P) | undefined
  >;

  export enum HttpMethods {
    GET = 'get',
    PUT = 'put',
    POST = 'post',
    DELETE = 'delete',
    OPTIONS = 'options',
    HEAD = 'head',
    PATCH = 'patch',
    TRACE = 'trace',
    QUERY = 'query',
  }

  export type PathItemObject<T extends {} = {}> = Modify<
    OpenAPIV3_1.PathItemObject<T>,
    {
      query?: OperationObject<T>;
      additionalOperations?: Record<string, OperationObject<T>>;
    }
  > &
    {
      [method in HttpMethods]?: OperationObject<T>;
    };

  export type OperationObject<T extends {} = {}> = OpenAPIV3_1.OperationObject<
    T
  >;

  export type ExternalDocumentationObject = OpenAPIV3_1.ExternalDocumentationObject;

  export type ParameterObject = OpenAPIV3_1.ParameterObject;

  export type HeaderObject = OpenAPIV3_1.HeaderObject;

  export type ParameterBaseObject = OpenAPIV3_1.ParameterBaseObject;

  export type NonArraySchemaObjectType = OpenAPIV3_1.NonArraySchemaObjectType;

  export type ArraySchemaObjectType = OpenAPIV3_1.ArraySchemaObjectType;

  export type SchemaObject = OpenAPIV3_1.SchemaObject;

  export interface ArraySchemaObject extends OpenAPIV3_1.ArraySchemaObject {}

  export interface NonArraySchemaObject
    extends OpenAPIV3_1.NonArraySchemaObject {}

  export type BaseSchemaObject = OpenAPIV3_1.BaseSchemaObject;

  export type DiscriminatorObject = OpenAPIV3_1.DiscriminatorObject;

  export type XMLObject = OpenAPIV3_1.XMLObject;

  export type ReferenceObject = OpenAPIV3_1.ReferenceObject;

  export type ExampleObject = OpenAPIV3_1.ExampleObject;

  export type MediaTypeObject = Modify<
    OpenAPIV3_1.MediaTypeObject,
    {
      itemSchema?: SchemaObject | ReferenceObject;
      prefixEncoding?: EncodingObject[];
      itemEncoding?: EncodingObject;
    }
  >;

  export type EncodingObject = OpenAPIV3_1.EncodingObject;

  export type RequestBodyObject = Modify<
    OpenAPIV3_1.RequestBodyObject,
    {
      content: { [media: string]: MediaTypeObject };
    }
  >;

  export type ResponsesObject = Record<
    string,
    ReferenceObject | ResponseObject
  >;

  export type ResponseObject = Modify<
    OpenAPIV3_1.ResponseObject,
    {
      summary?: string;
      headers?: { [header: string]: ReferenceObject | HeaderObject };
      content?: { [media: string]: MediaTypeObject };
      links?: { [link: string]: ReferenceObject | LinkObject };
    }
  >;

  export type LinkObject = Modify<
    OpenAPIV3_1.LinkObject,
    {
      server?: ServerObject;
    }
  >;

  export type CallbackObject = Record<string, PathItemObject | ReferenceObject>;

  export type SecurityRequirementObject = OpenAPIV3_1.SecurityRequirementObject;

  export type ComponentsObject = Modify<
    OpenAPIV3_1.ComponentsObject,
    {
      schemas?: Record<string, SchemaObject>;
      responses?: Record<string, ReferenceObject | ResponseObject>;
      parameters?: Record<string, ReferenceObject | ParameterObject>;
      examples?: Record<string, ReferenceObject | ExampleObject>;
      requestBodies?: Record<string, ReferenceObject | RequestBodyObject>;
      headers?: Record<string, ReferenceObject | HeaderObject>;
      securitySchemes?: Record<string, ReferenceObject | SecuritySchemeObject>;
      links?: Record<string, ReferenceObject | LinkObject>;
      callbacks?: Record<string, ReferenceObject | CallbackObject>;
      pathItems?: Record<string, ReferenceObject | PathItemObject>;
      mediaTypes?: Record<string, ReferenceObject | MediaTypeObject>;
    }
  >;

  export type SecuritySchemeObject =
    | HttpSecurityScheme
    | ApiKeySecurityScheme
    | OAuth2SecurityScheme
    | OpenIdSecurityScheme
    | MutualTLSSecurityScheme;

  export interface MutualTLSSecurityScheme {
    type: 'mutualTLS';
    description?: string;
    deprecated?: boolean;
  }

  export type HttpSecurityScheme = Modify<
    OpenAPIV3_1.HttpSecurityScheme,
    {
      deprecated?: boolean;
    }
  >;

  export type ApiKeySecurityScheme = Modify<
    OpenAPIV3_1.ApiKeySecurityScheme,
    {
      deprecated?: boolean;
    }
  >;

  export type OAuth2SecurityScheme = Modify<
    OpenAPIV3_1.OAuth2SecurityScheme,
    {
      oauth2MetadataUrl?: string;
      deprecated?: boolean;
      flows: {
        implicit?: OAuthFlowObject;
        password?: OAuthFlowObject;
        clientCredentials?: OAuthFlowObject;
        authorizationCode?: OAuthFlowObject;
        deviceAuthorization?: OAuthFlowObject;
      };
    }
  >;

  export type OpenIdSecurityScheme = Modify<
    OpenAPIV3_1.OpenIdSecurityScheme,
    {
      deprecated?: boolean;
    }
  >;

  export type TagObject = Modify<
    OpenAPIV3_1.TagObject,
    {
      summary?: string;
      parent?: string;
      kind?: string;
    }
  >;
}

export namespace OpenAPIV3_1 {
  type Modify<T, R> = Omit<T, keyof R> & R;

  type PathsWebhooksComponents<T extends {} = {}> = {
    paths: PathsObject<T>;
    webhooks: Record<string, PathItemObject | ReferenceObject>;
    components: ComponentsObject;
  };

  export type Document<T extends {} = {}> = Modify<
    Omit<OpenAPIV3.Document<T>, 'paths' | 'components'>,
    {
      info: InfoObject;
      jsonSchemaDialect?: string;
      servers?: ServerObject[];
    } & (
      | (Pick<PathsWebhooksComponents<T>, 'paths'> &
          Omit<Partial<PathsWebhooksComponents<T>>, 'paths'>)
      | (Pick<PathsWebhooksComponents<T>, 'webhooks'> &
          Omit<Partial<PathsWebhooksComponents<T>>, 'webhooks'>)
      | (Pick<PathsWebhooksComponents<T>, 'components'> &
          Omit<Partial<PathsWebhooksComponents<T>>, 'components'>)
    )
  >;

  export type InfoObject = Modify<
    OpenAPIV3.InfoObject,
    {
      summary?: string;
      license?: LicenseObject;
    }
  >;

  export type ContactObject = OpenAPIV3.ContactObject;

  export type LicenseObject = Modify<
    OpenAPIV3.LicenseObject,
    {
      identifier?: string;
    }
  >;

  export type ServerObject = Modify<
    OpenAPIV3.ServerObject,
    {
      url: string;
      description?: string;
      variables?: Record<string, ServerVariableObject>;
    }
  >;

  export type ServerVariableObject = Modify<
    OpenAPIV3.ServerVariableObject,
    {
      enum?: [string, ...string[]];
    }
  >;

  export type PathsObject<T extends {} = {}, P extends {} = {}> = Record<
    `/${string}`,
    (PathItemObject<T> & P) | undefined
  > &
    OpenAPI.Extensible;

  export type HttpMethods = OpenAPIV3.HttpMethods;

  export type PathItemObject<T extends {} = {}> = Modify<
    OpenAPIV3.PathItemObject<T>,
    {
      servers?: ServerObject[];
      parameters?: (ReferenceObject | ParameterObject)[];
    }
  > &
    {
      [method in HttpMethods]?: OperationObject<T>;
    };

  export type OperationObject<T extends {} = {}> = Modify<
    OpenAPIV3.OperationObject<T>,
    {
      parameters?: (ReferenceObject | ParameterObject)[];
      requestBody?: ReferenceObject | RequestBodyObject;
      responses?: ResponsesObject;
      callbacks?: Record<string, ReferenceObject | CallbackObject>;
      servers?: ServerObject[];
    }
  > &
    T;

  export type ExternalDocumentationObject = OpenAPIV3.ExternalDocumentationObject;

  type ParameterBaseFields = {
    schema?: ReferenceObject | SchemaObject;
    examples?: Record<string, ReferenceObject | ExampleObject>;
    content?: Record<string, MediaTypeObject>;
  };

  export type ParameterObject = Modify<
    OpenAPIV3.ParameterObject,
    ParameterBaseFields
  >;

  export type HeaderObject = ParameterBaseObject;

  export type ParameterBaseObject = Modify<
    OpenAPIV3.ParameterBaseObject,
    ParameterBaseFields
  >;

  export type NonArraySchemaObjectType =
    | OpenAPIV3.NonArraySchemaObjectType
    | 'null';

  export type ArraySchemaObjectType = OpenAPIV3.ArraySchemaObjectType;

  /**
   * There is no way to tell typescript to require items when type is either 'array' or array containing 'array' type
   * 'items' will be always visible as optional
   * Casting schema object to ArraySchemaObject or NonArraySchemaObject will work fine
   */
  export type SchemaObject =
    | ArraySchemaObject
    | NonArraySchemaObject
    | MixedSchemaObject
    | boolean;

  export interface ArraySchemaObject extends BaseSchemaObject {
    type: ArraySchemaObjectType;
    items: ReferenceObject | SchemaObject;
  }

  export interface NonArraySchemaObject extends BaseSchemaObject {
    type?: NonArraySchemaObjectType;
  }

  interface MixedSchemaObject extends BaseSchemaObject {
    type?: (ArraySchemaObjectType | NonArraySchemaObjectType)[];
    items?: ReferenceObject | SchemaObject;
  }

  export type BaseSchemaObject = Modify<
    Omit<OpenAPIV3.BaseSchemaObject, 'nullable'>,
    {
      examples?: OpenAPIV3.BaseSchemaObject['example'][];
      /**
       * @deprecated Use `examples` instead. OpenAPI 3.1 deprecates `example` in
       * favor of the JSON Schema `examples` keyword, and later versions of the
       * specification may remove it.
       */
      example?: OpenAPIV3.BaseSchemaObject['example'];
      exclusiveMinimum?: boolean | number;
      exclusiveMaximum?: boolean | number;
      contentMediaType?: string;
      $schema?: string;
      additionalProperties?: boolean | ReferenceObject | SchemaObject;
      properties?: {
        [name: string]: ReferenceObject | SchemaObject;
      };
      allOf?: (ReferenceObject | SchemaObject)[];
      oneOf?: (ReferenceObject | SchemaObject)[];
      anyOf?: (ReferenceObject | SchemaObject)[];
      not?: ReferenceObject | SchemaObject;
      discriminator?: DiscriminatorObject;
      externalDocs?: ExternalDocumentationObject;
      xml?: XMLObject;
      const?: any;
    }
  >;

  export type DiscriminatorObject = OpenAPIV3.DiscriminatorObject &
    OpenAPI.Extensible;

  export type XMLObject = OpenAPIV3.XMLObject;

  export type ReferenceObject = Modify<
    OpenAPIV3.ReferenceObject,
    {
      summary?: string;
      description?: string;
    }
  >;

  export type ExampleObject = OpenAPIV3.ExampleObject;

  export type MediaTypeObject = Modify<
    OpenAPIV3.MediaTypeObject,
    {
      schema?: SchemaObject | ReferenceObject;
      examples?: Record<string, ReferenceObject | ExampleObject>;
      encoding?: Record<string, EncodingObject>;
    }
  >;

  export type EncodingObject = Modify<
    OpenAPIV3.EncodingObject,
    {
      headers?: Record<string, ReferenceObject | HeaderObject>;
    }
  >;

  export type RequestBodyObject = Modify<
    OpenAPIV3.RequestBodyObject,
    {
      content: { [media: string]: MediaTypeObject };
    }
  >;

  export type ResponsesObject = Record<
    `${string}`,
    ReferenceObject | ResponseObject
  > &
    OpenAPI.Extensible;

  export type ResponseObject = Modify<
    OpenAPIV3.ResponseObject,
    {
      headers?: { [header: string]: ReferenceObject | HeaderObject };
      content?: { [media: string]: MediaTypeObject };
      links?: { [link: string]: ReferenceObject | LinkObject };
    }
  >;

  export type LinkObject = Modify<
    OpenAPIV3.LinkObject,
    {
      server?: ServerObject;
    }
  >;

  export type CallbackObject = Record<string, PathItemObject | ReferenceObject>;

  export type SecurityRequirementObject = OpenAPIV3.SecurityRequirementObject;

  export type ComponentsObject = Modify<
    OpenAPIV3.ComponentsObject,
    {
      schemas?: Record<string, SchemaObject>;
      responses?: Record<string, ReferenceObject | ResponseObject>;
      parameters?: Record<string, ReferenceObject | ParameterObject>;
      examples?: Record<string, ReferenceObject | ExampleObject>;
      requestBodies?: Record<string, ReferenceObject | RequestBodyObject>;
      headers?: Record<string, ReferenceObject | HeaderObject>;
      securitySchemes?: Record<string, ReferenceObject | SecuritySchemeObject>;
      links?: Record<string, ReferenceObject | LinkObject>;
      callbacks?: Record<string, ReferenceObject | CallbackObject>;
      pathItems?: Record<string, ReferenceObject | PathItemObject>;
    }
  >;

  export type SecuritySchemeObject = OpenAPIV3.SecuritySchemeObject;

  export type HttpSecurityScheme = OpenAPIV3.HttpSecurityScheme;

  export type ApiKeySecurityScheme = OpenAPIV3.ApiKeySecurityScheme;

  export type OAuth2SecurityScheme = OpenAPIV3.OAuth2SecurityScheme;

  export type OpenIdSecurityScheme = OpenAPIV3.OpenIdSecurityScheme;

  export type TagObject = OpenAPIV3.TagObject;
}

export namespace OpenAPIV3 {
  export interface Document<T extends {} = {}> extends OpenAPI.Extensible {
    openapi: string;
    info: InfoObject;
    servers?: ServerObject[];
    paths: PathsObject<T>;
    components?: ComponentsObject;
    security?: SecurityRequirementObject[];
    tags?: TagObject[];
    externalDocs?: ExternalDocumentationObject;
    'x-express-openapi-additional-middleware'?: (
      | ((request: any, response: any, next: any) => Promise<void>)
      | ((request: any, response: any, next: any) => void)
    )[];
    'x-express-openapi-validation-strict'?: boolean;
  }

  export interface InfoObject extends OpenAPI.Extensible {
    title: string;
    description?: string;
    termsOfService?: string;
    contact?: ContactObject;
    license?: LicenseObject;
    version: string;
  }

  export interface ContactObject extends OpenAPI.Extensible {
    name?: string;
    url?: string;
    email?: string;
  }

  export interface LicenseObject extends OpenAPI.Extensible {
    name: string;
    url?: string;
  }

  export interface ServerObject extends OpenAPI.Extensible {
    url: string;
    description?: string;
    variables?: { [variable: string]: ServerVariableObject };
  }

  export interface ServerVariableObject extends OpenAPI.Extensible {
    enum?: string[] | number[];
    default: string | number;
    description?: string;
  }

  export interface PathsObject<T extends {} = {}, P extends {} = {}>
    extends OpenAPI.Extensible {
    [pattern: `/${string}`]: (PathItemObject<T> & P) | undefined;
  }

  // All HTTP methods allowed by OpenAPI 3 spec
  // See https://swagger.io/specification/#path-item-object
  // You can use keys or values from it in TypeScript code like this:
  //     for (const method of Object.values(OpenAPIV3.HttpMethods)) { … }
  export enum HttpMethods {
    GET = 'get',
    PUT = 'put',
    POST = 'post',
    DELETE = 'delete',
    OPTIONS = 'options',
    HEAD = 'head',
    PATCH = 'patch',
    TRACE = 'trace',
  }

  export type PathItemObject<T extends {} = {}> = {
    $ref?: string;
    summary?: string;
    description?: string;
    servers?: ServerObject[];
    parameters?: (ReferenceObject | ParameterObject)[];
  } & {
    [method in HttpMethods]?: OperationObject<T>;
  } &
    OpenAPI.Extensible;

  export type OperationObject<T extends {} = {}> = {
    tags?: string[];
    summary?: string;
    description?: string;
    externalDocs?: ExternalDocumentationObject;
    operationId?: string;
    parameters?: (ReferenceObject | ParameterObject)[];
    requestBody?: ReferenceObject | RequestBodyObject;
    responses: ResponsesObject;
    callbacks?: { [callback: string]: ReferenceObject | CallbackObject };
    deprecated?: boolean;
    security?: SecurityRequirementObject[];
    servers?: ServerObject[];
  } & T &
    OpenAPI.Extensible;

  export interface ExternalDocumentationObject extends OpenAPI.Extensible {
    description?: string;
    url: string;
  }

  export interface ParameterObject extends ParameterBaseObject {
    name: string;
    in: string;
  }

  export interface HeaderObject extends ParameterBaseObject {}

  export interface ParameterBaseObject extends OpenAPI.Extensible {
    description?: string;
    required?: boolean;
    deprecated?: boolean;
    allowEmptyValue?: boolean;
    style?: string;
    explode?: boolean;
    allowReserved?: boolean;
    schema?: ReferenceObject | SchemaObject;
    example?: any;
    examples?: { [media: string]: ReferenceObject | ExampleObject };
    content?: { [media: string]: MediaTypeObject };
  }
  export type NonArraySchemaObjectType =
    | 'boolean'
    | 'object'
    | 'number'
    | 'string'
    | 'integer';
  export type ArraySchemaObjectType = 'array';
  export type SchemaObject = ArraySchemaObject | NonArraySchemaObject;

  export interface ArraySchemaObject extends BaseSchemaObject {
    type: ArraySchemaObjectType;
    items: ReferenceObject | SchemaObject;
  }

  export interface NonArraySchemaObject extends BaseSchemaObject {
    type?: NonArraySchemaObjectType;
  }

  export interface BaseSchemaObject extends OpenAPI.Extensible {
    // JSON schema allowed properties, adjusted for OpenAPI
    title?: string;
    description?: string;
    format?: string;
    default?: any;
    multipleOf?: number;
    maximum?: number;
    exclusiveMaximum?: boolean;
    minimum?: number;
    exclusiveMinimum?: boolean;
    maxLength?: number;
    minLength?: number;
    pattern?: string;
    additionalProperties?: boolean | ReferenceObject | SchemaObject;
    maxItems?: number;
    minItems?: number;
    uniqueItems?: boolean;
    maxProperties?: number;
    minProperties?: number;
    required?: string[];
    enum?: any[];
    properties?: {
      [name: string]: ReferenceObject | SchemaObject;
    };
    allOf?: (ReferenceObject | SchemaObject)[];
    oneOf?: (ReferenceObject | SchemaObject)[];
    anyOf?: (ReferenceObject | SchemaObject)[];
    not?: ReferenceObject | SchemaObject;

    // OpenAPI-specific properties
    nullable?: boolean;
    discriminator?: DiscriminatorObject;
    readOnly?: boolean;
    writeOnly?: boolean;
    xml?: XMLObject;
    externalDocs?: ExternalDocumentationObject;
    example?: any;
    deprecated?: boolean;
  }

  export interface DiscriminatorObject {
    propertyName: string;
    mapping?: { [value: string]: string };
  }

  export interface XMLObject extends OpenAPI.Extensible {
    name?: string;
    namespace?: string;
    prefix?: string;
    attribute?: boolean;
    wrapped?: boolean;
  }

  export interface ReferenceObject {
    $ref: string;
  }

  export interface ExampleObject extends OpenAPI.Extensible {
    summary?: string;
    description?: string;
    value?: any;
    externalValue?: string;
  }

  export interface MediaTypeObject extends OpenAPI.Extensible {
    schema?: ReferenceObject | SchemaObject;
    example?: any;
    examples?: { [media: string]: ReferenceObject | ExampleObject };
    encoding?: { [media: string]: EncodingObject };
  }

  export interface EncodingObject extends OpenAPI.Extensible {
    contentType?: string;
    headers?: { [header: string]: ReferenceObject | HeaderObject };
    style?: string;
    explode?: boolean;
    allowReserved?: boolean;
  }

  export interface RequestBodyObject extends OpenAPI.Extensible {
    description?: string;
    content: { [media: string]: MediaTypeObject };
    required?: boolean;
  }

  export interface ResponsesObject extends OpenAPI.Extensible {
    [code: `${number}`]: ReferenceObject | ResponseObject;
  }

  export interface ResponseObject extends OpenAPI.Extensible {
    description: string;
    headers?: { [header: string]: ReferenceObject | HeaderObject };
    content?: { [media: string]: MediaTypeObject };
    links?: { [link: string]: ReferenceObject | LinkObject };
  }

  export interface LinkObject extends OpenAPI.Extensible {
    operationRef?: string;
    operationId?: string;
    parameters?: { [parameter: string]: any };
    requestBody?: any;
    description?: string;
    server?: ServerObject;
  }

  export interface CallbackObject {
    [url: string]: PathItemObject;
  }

  export interface SecurityRequirementObject {
    [name: string]: string[];
  }

  export interface ComponentsObject extends OpenAPI.Extensible {
    schemas?: { [key: string]: ReferenceObject | SchemaObject };
    responses?: { [key: string]: ReferenceObject | ResponseObject };
    parameters?: { [key: string]: ReferenceObject | ParameterObject };
    examples?: { [key: string]: ReferenceObject | ExampleObject };
    requestBodies?: { [key: string]: ReferenceObject | RequestBodyObject };
    headers?: { [key: string]: ReferenceObject | HeaderObject };
    securitySchemes?: { [key: string]: ReferenceObject | SecuritySchemeObject };
    links?: { [key: string]: ReferenceObject | LinkObject };
    callbacks?: { [key: string]: ReferenceObject | CallbackObject };
  }

  export type SecuritySchemeObject =
    | HttpSecurityScheme
    | ApiKeySecurityScheme
    | OAuth2SecurityScheme
    | OpenIdSecurityScheme;

  export interface HttpSecurityScheme extends OpenAPI.Extensible {
    type: 'http';
    description?: string;
    scheme: string;
    bearerFormat?: string;
  }

  export interface ApiKeySecurityScheme extends OpenAPI.Extensible {
    type: 'apiKey';
    description?: string;
    name: string;
    in: string;
  }

  export interface OAuth2SecurityScheme extends OpenAPI.Extensible {
    type: 'oauth2';
    description?: string;
    flows: {
      implicit?: {
        authorizationUrl: string;
        refreshUrl?: string;
        scopes: { [scope: string]: string };
      } & OpenAPI.Extensible;
      password?: {
        tokenUrl: string;
        refreshUrl?: string;
        scopes: { [scope: string]: string };
      } & OpenAPI.Extensible;
      clientCredentials?: {
        tokenUrl: string;
        refreshUrl?: string;
        scopes: { [scope: string]: string };
      } & OpenAPI.Extensible;
      authorizationCode?: {
        authorizationUrl: string;
        tokenUrl: string;
        refreshUrl?: string;
        scopes: { [scope: string]: string };
      } & OpenAPI.Extensible;
    } & OpenAPI.Extensible;
  }

  export interface OpenIdSecurityScheme extends OpenAPI.Extensible {
    type: 'openIdConnect';
    description?: string;
    openIdConnectUrl: string;
  }

  export interface TagObject extends OpenAPI.Extensible {
    name: string;
    description?: string;
    externalDocs?: ExternalDocumentationObject;
  }
}

export namespace OpenAPIV2 {
  export interface Document<T extends {} = {}> extends OpenAPI.Extensible {
    basePath?: string;
    consumes?: MimeTypes;
    definitions?: DefinitionsObject;
    externalDocs?: ExternalDocumentationObject;
    host?: string;
    info: InfoObject;
    parameters?: ParametersDefinitionsObject;
    paths: PathsObject<T>;
    produces?: MimeTypes;
    responses?: ResponsesDefinitionsObject;
    schemes?: string[];
    security?: SecurityRequirementObject[];
    securityDefinitions?: SecurityDefinitionsObject;
    swagger: string;
    tags?: TagObject[];
    'x-express-openapi-additional-middleware'?: (
      | ((request: any, response: any, next: any) => Promise<void>)
      | ((request: any, response: any, next: any) => void)
    )[];
    'x-express-openapi-validation-strict'?: boolean;
  }

  export interface TagObject extends OpenAPI.Extensible {
    name: string;
    description?: string;
    externalDocs?: ExternalDocumentationObject;
  }

  export interface SecuritySchemeObjectBase extends OpenAPI.Extensible {
    type: 'basic' | 'apiKey' | 'oauth2';
    description?: string;
  }

  export interface SecuritySchemeBasic extends SecuritySchemeObjectBase {
    type: 'basic';
  }

  export interface SecuritySchemeApiKey extends SecuritySchemeObjectBase {
    type: 'apiKey';
    name: string;
    in: string;
  }

  export type SecuritySchemeOauth2 =
    | SecuritySchemeOauth2Implicit
    | SecuritySchemeOauth2AccessCode
    | SecuritySchemeOauth2Password
    | SecuritySchemeOauth2Application;

  export interface ScopesObject {
    [index: string]: any;
  }

  export interface SecuritySchemeOauth2Base extends SecuritySchemeObjectBase {
    type: 'oauth2';
    flow: 'implicit' | 'password' | 'application' | 'accessCode';
    scopes: ScopesObject;
  }

  export interface SecuritySchemeOauth2Implicit
    extends SecuritySchemeOauth2Base {
    flow: 'implicit';
    authorizationUrl: string;
  }

  export interface SecuritySchemeOauth2AccessCode
    extends SecuritySchemeOauth2Base {
    flow: 'accessCode';
    authorizationUrl: string;
    tokenUrl: string;
  }

  export interface SecuritySchemeOauth2Password
    extends SecuritySchemeOauth2Base {
    flow: 'password';
    tokenUrl: string;
  }

  export interface SecuritySchemeOauth2Application
    extends SecuritySchemeOauth2Base {
    flow: 'application';
    tokenUrl: string;
  }

  export type SecuritySchemeObject =
    | SecuritySchemeBasic
    | SecuritySchemeApiKey
    | SecuritySchemeOauth2;

  export interface SecurityDefinitionsObject {
    [index: string]: SecuritySchemeObject;
  }

  export interface SecurityRequirementObject {
    [index: string]: string[];
  }

  export interface ReferenceObject {
    $ref: string;
  }

  export type Response = ResponseObject | ReferenceObject;

  export interface ResponsesDefinitionsObject {
    [index: string]: ResponseObject;
  }

  export type Schema = SchemaObject | ReferenceObject;

  export interface ResponseObject extends OpenAPI.Extensible {
    description: string;
    schema?: Schema;
    headers?: HeadersObject;
    examples?: ExampleObject;
  }

  export interface HeadersObject {
    [index: string]: HeaderObject;
  }

  export interface HeaderObject extends ItemsObject {
    description?: string;
  }

  export interface ExampleObject {
    [index: string]: any;
  }

  export type OperationObject<T extends {} = {}> = {
    tags?: string[];
    summary?: string;
    description?: string;
    externalDocs?: ExternalDocumentationObject;
    operationId?: string;
    consumes?: MimeTypes;
    produces?: MimeTypes;
    parameters?: Parameters;
    responses: ResponsesObject;
    schemes?: string[];
    deprecated?: boolean;
    security?: SecurityRequirementObject[];
  } & T &
    OpenAPI.Extensible;

  export interface ResponsesObject extends OpenAPI.Extensible {
    [index: `${number}`]: Response | undefined;
    default?: Response;
  }

  export type Parameters = (ReferenceObject | Parameter)[];

  export type Parameter = InBodyParameterObject | GeneralParameterObject;

  export interface InBodyParameterObject extends ParameterObject {
    schema: Schema;
  }

  export interface GeneralParameterObject extends ParameterObject, ItemsObject {
    allowEmptyValue?: boolean;
  }

  // All HTTP methods allowed by OpenAPI 2 spec
  // See https://swagger.io/specification/v2#path-item-object
  // You can use keys or values from it in TypeScript code like this:
  //     for (const method of Object.values(OpenAPIV2.HttpMethods)) { … }
  export enum HttpMethods {
    GET = 'get',
    PUT = 'put',
    POST = 'post',
    DELETE = 'delete',
    OPTIONS = 'options',
    HEAD = 'head',
    PATCH = 'patch',
  }

  export type PathItemObject<T extends {} = {}> = {
    $ref?: string;
    parameters?: Parameters;
  } & {
    [method in HttpMethods]?: OperationObject<T>;
  } &
    OpenAPI.Extensible;

  export interface PathsObject<T extends {} = {}> extends OpenAPI.Extensible {
    [index: `/${string}`]: PathItemObject<T>;
  }

  export interface ParametersDefinitionsObject {
    [index: string]: ParameterObject;
  }

  export interface ParameterObject {
    name: string;
    in: string;
    description?: string;
    required?: boolean;
    [index: string]: any;
  }

  export type MimeTypes = string[];

  export interface DefinitionsObject {
    [index: string]: SchemaObject;
  }

  export interface SchemaObject extends IJsonSchema, OpenAPI.Extensible {
    [index: string]: any;
    discriminator?: string;
    readOnly?: boolean;
    xml?: XMLObject;
    externalDocs?: ExternalDocumentationObject;
    example?: any;
    default?: any;
    items?: ItemsObject | ReferenceObject;
    properties?: {
      [name: string]: SchemaObject;
    };
  }

  export interface ExternalDocumentationObject {
    [index: string]: any;
    description?: string;
    url: string;
  }

  export interface ItemsObject extends OpenAPI.Extensible {
    type: string;
    format?: string;
    items?: ItemsObject | ReferenceObject;
    collectionFormat?: string;
    default?: any;
    maximum?: number;
    exclusiveMaximum?: boolean;
    minimum?: number;
    exclusiveMinimum?: boolean;
    maxLength?: number;
    minLength?: number;
    pattern?: string;
    maxItems?: number;
    minItems?: number;
    uniqueItems?: boolean;
    enum?: any[];
    multipleOf?: number;
    $ref?: string;
  }

  export interface XMLObject {
    [index: string]: any;
    name?: string;
    namespace?: string;
    prefix?: string;
    attribute?: boolean;
    wrapped?: boolean;
  }

  export interface InfoObject extends OpenAPI.Extensible {
    title: string;
    description?: string;
    termsOfService?: string;
    contact?: ContactObject;
    license?: LicenseObject;
    version: string;
  }

  export interface ContactObject extends OpenAPI.Extensible {
    name?: string;
    url?: string;
    email?: string;
  }

  export interface LicenseObject extends OpenAPI.Extensible {
    name: string;
    url?: string;
  }
}

export interface IJsonSchema {
  id?: string;
  $schema?: string;
  title?: string;
  description?: string;
  multipleOf?: number;
  maximum?: number;
  exclusiveMaximum?: boolean;
  minimum?: number;
  exclusiveMinimum?: boolean;
  maxLength?: number;
  minLength?: number;
  pattern?: string;
  additionalItems?: boolean | IJsonSchema;
  items?: IJsonSchema | IJsonSchema[];
  maxItems?: number;
  minItems?: number;
  uniqueItems?: boolean;
  maxProperties?: number;
  minProperties?: number;
  required?: string[];
  additionalProperties?: boolean | IJsonSchema;
  definitions?: {
    [name: string]: IJsonSchema;
  };
  properties?: {
    [name: string]: IJsonSchema;
  };
  patternProperties?: {
    [name: string]: IJsonSchema;
  };
  dependencies?: {
    [name: string]: IJsonSchema | string[];
  };
  enum?: any[];
  type?: string | string[];
  allOf?: IJsonSchema[];
  anyOf?: IJsonSchema[];
  oneOf?: IJsonSchema[];
  not?: IJsonSchema;
  $ref?: string;
}
