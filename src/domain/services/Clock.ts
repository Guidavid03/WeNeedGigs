// Clock (Relogio). Iteration 3, 6.4: provides the current timestamp so that deadlines are testable.
export interface Clock {
  now(): Date;
}