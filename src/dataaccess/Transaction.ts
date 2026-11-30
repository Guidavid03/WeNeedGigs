// Transação (Transacao). Iteração 3, 6.3 e 6.5: executa uma operação como unidade indivisível, revertendo se falhar.
export interface Transaction {
  execute<T>(operation: () => T): T;
}