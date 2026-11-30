// Relógio (Relogio). Iteração 3, 6.4: fornece o instante atual, para que os prazos sejam testáveis.
export interface Clock {
  now(): Date;
}