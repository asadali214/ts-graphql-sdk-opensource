# TypeScript GraphQL SDK

This SDK is generated using [graphql-codegen](https://www.graphql-code-generator.com/), a powerful tool for generating TypeScript types and SDKs from GraphQL schemas and operations.

## How the SDK is Generated

1. **GraphQL Schema**: The schema is defined in `poc-schema.graphql`.
2. **GraphQL Operations**: All queries, mutations, and fragments are defined in `operations.graphql`.
3. **Codegen Configuration**: The `codegen.yml` file configures how the SDK and types are generated.
4. **Run Codegen**: Execute the codegen command to generate TypeScript types and SDK code.

## Files Explained

### `codegen.yml`
This file configures graphql-codegen. It specifies:
- The location of your GraphQL schema (`poc-schema.graphql`).
- The location of your GraphQL operations (`operations.graphql`).
- The output path for generated TypeScript types and SDK (`types/generated-types.ts`).
- The plugins to use (e.g., `typescript`, `typescript-operations`, `typescript-graphql-request`).

**Example:**
```yaml
schema: ./poc-schema.graphql
documents: ./operations.graphql
generates:
  ./types/generated-types.ts:
    plugins:
      - typescript
      - typescript-operations
      - typescript-graphql-request
```

### `operations.graphql`
This file contains all the GraphQL operations (queries, mutations, fragments) that you want to generate TypeScript types and SDK methods for. Each operation should be valid against your schema.

**Example:**
```graphql
query GetUser($id: ID!) {
  user(id: $id) {
    id
    name
    email
  }
}
```

## Generating the SDK

To generate the SDK, run:

```shell
npx graphql-codegen
```

This will read your schema and operations, then generate TypeScript types and SDK code in `types/generated-types.ts`.

## Testing

Unit tests for the generated SDK were not provided by `graphql-codegen` these should be managed separately, you can be find them in the `test/` directory.

---

For more details, see the [GraphQL Code Generator documentation](https://www.graphql-code-generator.com/docs/getting-started/).
