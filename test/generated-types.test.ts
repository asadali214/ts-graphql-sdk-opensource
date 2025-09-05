
import { GraphQLClient } from 'graphql-request';
import { getSdk } from '../types/generated-types';


describe('getSdk', () => {
  let sdk: ReturnType<typeof getSdk>;
  beforeAll(() => {
    sdk = getSdk(new GraphQLClient('http://localhost:4000'));
  });

  it('should get current user', async () => {
    const result = await sdk.GetCurrentUser();
    expect(result.currentUser?.id).toBe('1');
    expect(result.currentUser?.name).toBe('Test User');
  });

  it('should get account by id', async () => {
    const result = await sdk.GetAccount({ id: '101' });
    expect(result.account?.id).toBe('101');
    expect(result.account?.type).toBe('CHECKING');
  });

  it('should perform a transfer', async () => {
    const result = await sdk.Transfer({ input: { fromAccountId: '101', toAccountId: '101', amount: 50, currency: 'USD' as any } });
    expect(result.transfer.id).toBeDefined();
    expect(result.transfer.status).toBe('COMPLETED');
    expect(result.transfer.amount).toBe(50);
  });
});
