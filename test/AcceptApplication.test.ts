// Testes do UC11 (TesteAceitarCandidatura). Iteração 3, 6.6: um teste por cenário, ao nível do domínio.
import { describe, it } from 'vitest';

describe('UC11 - Accept application', () => {
  it.todo('accepts successfully: application ACCEPTED, listing AGREED, active agreement created');
  it.todo('suspends the other pending applications');
  it.todo('notifies the selected artist and the suspended artists');
  it.todo('fails when the deadline is reached and changes nothing');
  it.todo('fails when the listing is already agreed');
  it.todo('fails when the venue is not responsible for the listing (RNF02)');
  it.todo('fails when the application does not exist');
});