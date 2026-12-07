import { ticketRepositoryContract } from '../../pruebas/shared/ticket-repository.contract.js';
import { InMemoryTicketRepository } from '../../../../../../modulo-8-notificaciones-documentos-soporte/services/support/src/models/ticket.model.js';

// El repositorio en memoria debe cumplir el mismo contrato que el de
// PostgreSQL (tests/integration/postgres-ticket.repository.integration.test.ts).
ticketRepositoryContract('InMemoryTicketRepository', () => new InMemoryTicketRepository());
