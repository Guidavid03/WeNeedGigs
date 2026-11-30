// Transaction (Transacao). Iteration 3, 6.3 and 6.5: executes an operation as an indivisible unit, rolling back on failure.
export interface Transaction {
  execute<T>(operation: () => T): T;
}