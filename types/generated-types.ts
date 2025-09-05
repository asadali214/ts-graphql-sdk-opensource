import { GraphQLClient } from 'graphql-request';
import * as Dom from 'graphql-request/dist/types.dom';
import gql from 'graphql-tag';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  CurrencyAmount: { input: any; output: any; }
  DateTime: { input: any; output: any; }
};

export type Account = {
  __typename?: 'Account';
  balance: Scalars['CurrencyAmount']['output'];
  currency: Currency;
  id: Scalars['ID']['output'];
  transactions: Array<Transaction>;
  type: AccountType;
  user: User;
};


export type AccountTransactionsArgs = {
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};

export enum AccountType {
  Checking = 'CHECKING',
  Investment = 'INVESTMENT',
  Loan = 'LOAN',
  Savings = 'SAVINGS'
}

export enum Currency {
  Eur = 'EUR',
  Gbp = 'GBP',
  Pkr = 'PKR',
  Usd = 'USD'
}

export type Mutation = {
  __typename?: 'Mutation';
  transfer: Payment;
};


export type MutationTransferArgs = {
  input: TransferInput;
};

export type Payment = {
  __typename?: 'Payment';
  amount: Scalars['CurrencyAmount']['output'];
  currency: Currency;
  fromAccount: Account;
  id: Scalars['ID']['output'];
  status: PaymentStatus;
  timestamp: Scalars['DateTime']['output'];
  toAccount: Account;
};

export enum PaymentStatus {
  Cancelled = 'CANCELLED',
  Completed = 'COMPLETED',
  Failed = 'FAILED',
  Pending = 'PENDING'
}

export type Query = {
  __typename?: 'Query';
  account?: Maybe<Account>;
  accounts: Array<Account>;
  currentUser?: Maybe<User>;
  transactions: Array<Transaction>;
};


export type QueryAccountArgs = {
  id: Scalars['ID']['input'];
};


export type QueryTransactionsArgs = {
  accountId: Scalars['ID']['input'];
  limit?: InputMaybe<Scalars['Int']['input']>;
  offset?: InputMaybe<Scalars['Int']['input']>;
};

export type Transaction = {
  __typename?: 'Transaction';
  account: Account;
  amount: Scalars['CurrencyAmount']['output'];
  balanceAfter?: Maybe<Scalars['CurrencyAmount']['output']>;
  category?: Maybe<Scalars['String']['output']>;
  currency: Currency;
  description: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  timestamp: Scalars['DateTime']['output'];
};

export type TransferInput = {
  amount: Scalars['CurrencyAmount']['input'];
  currency: Currency;
  fromAccountId: Scalars['ID']['input'];
  toAccountId: Scalars['ID']['input'];
};

export type User = {
  __typename?: 'User';
  accounts: Array<Account>;
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  name: Scalars['String']['output'];
};

export type GetCurrentUserQueryVariables = Exact<{ [key: string]: never; }>;


export type GetCurrentUserQuery = { __typename?: 'Query', currentUser?: { __typename?: 'User', id: string, name: string, email: string, accounts: Array<{ __typename?: 'Account', id: string, type: AccountType, balance: any, currency: Currency }> } | null };

export type GetAccountQueryVariables = Exact<{
  id: Scalars['ID']['input'];
}>;


export type GetAccountQuery = { __typename?: 'Query', account?: { __typename?: 'Account', id: string, type: AccountType, balance: any, currency: Currency, transactions: Array<{ __typename?: 'Transaction', id: string, amount: any, description: string, timestamp: any }> } | null };

export type TransferMutationVariables = Exact<{
  input: TransferInput;
}>;


export type TransferMutation = { __typename?: 'Mutation', transfer: { __typename?: 'Payment', id: string, status: PaymentStatus, amount: any, currency: Currency, fromAccount: { __typename?: 'Account', id: string }, toAccount: { __typename?: 'Account', id: string } } };


export const GetCurrentUserDocument = gql`
    query GetCurrentUser {
  currentUser {
    id
    name
    email
    accounts {
      id
      type
      balance
      currency
    }
  }
}
    `;
export const GetAccountDocument = gql`
    query GetAccount($id: ID!) {
  account(id: $id) {
    id
    type
    balance
    currency
    transactions(limit: 5) {
      id
      amount
      description
      timestamp
    }
  }
}
    `;
export const TransferDocument = gql`
    mutation Transfer($input: TransferInput!) {
  transfer(input: $input) {
    id
    status
    amount
    currency
    fromAccount {
      id
    }
    toAccount {
      id
    }
  }
}
    `;

export type SdkFunctionWrapper = <T>(action: (requestHeaders?:Record<string, string>) => Promise<T>, operationName: string, operationType?: string) => Promise<T>;


const defaultWrapper: SdkFunctionWrapper = (action, _operationName, _operationType) => action();

export function getSdk(client: GraphQLClient, withWrapper: SdkFunctionWrapper = defaultWrapper) {
  return {
    GetCurrentUser(variables?: GetCurrentUserQueryVariables, requestHeaders?: Dom.RequestInit["headers"]): Promise<GetCurrentUserQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetCurrentUserQuery>(GetCurrentUserDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetCurrentUser', 'query');
    },
    GetAccount(variables: GetAccountQueryVariables, requestHeaders?: Dom.RequestInit["headers"]): Promise<GetAccountQuery> {
      return withWrapper((wrappedRequestHeaders) => client.request<GetAccountQuery>(GetAccountDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'GetAccount', 'query');
    },
    Transfer(variables: TransferMutationVariables, requestHeaders?: Dom.RequestInit["headers"]): Promise<TransferMutation> {
      return withWrapper((wrappedRequestHeaders) => client.request<TransferMutation>(TransferDocument, variables, {...requestHeaders, ...wrappedRequestHeaders}), 'Transfer', 'mutation');
    }
  };
}
export type Sdk = ReturnType<typeof getSdk>;