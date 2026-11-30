// Transação de teste (TransacaoTeste). Iteração 3, 6.6: executa diretamente a operação, sem reversão.
import { Transaction } from '../../src/dataaccess/Transaction';

export class TestTransaction implements Transaction {
  execute<T>(operation: () => T): T {
    return operation();
  }
}