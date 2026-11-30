// Test transaction (TransacaoTeste). Iteration 3, 6.6: executes the operation directly, without rollback.
import { Transaction } from '../../src/dataaccess/Transaction';

export class TestTransaction implements Transaction {
  execute<T>(operation: () => T): T {
    return operation();
  }
}