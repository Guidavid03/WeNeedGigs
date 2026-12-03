// Transacao (Transaction). Iteration 3, 6.3 and 6.5: executes an operation as an indivisible unit and rolls back on failure.
export interface Transaction {
  execute<T>(operation: () => T): T;
}
