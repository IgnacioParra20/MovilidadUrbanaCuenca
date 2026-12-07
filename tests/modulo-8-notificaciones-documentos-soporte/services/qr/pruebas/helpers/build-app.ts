import type { Express } from "express";

import { createApp } from "../../../../../../modulo-8-notificaciones-documentos-soporte/services/qr/src/app";
import type { DependencyCheck } from "../../../../../../modulo-8-notificaciones-documentos-soporte/services/qr/src/health";
import type { Logger } from "../../../../../../modulo-8-notificaciones-documentos-soporte/services/qr/src/observability/logger";
import { generateQrDataUrl, generateQrToken } from "../../../../../../modulo-8-notificaciones-documentos-soporte/services/qr/src/qr-generator";
import { loadQrConfig } from "../../../../../../modulo-8-notificaciones-documentos-soporte/services/qr/src/qr.config";
import { createQrService } from "../../../../../../modulo-8-notificaciones-documentos-soporte/services/qr/src/qr.service";
import { createInMemoryQrStore, type QrStore } from "../../../../../../modulo-8-notificaciones-documentos-soporte/services/qr/src/qr.store";

export interface BuildAppOptions {
  readonly store?: QrStore;
  readonly checkRedis?: DependencyCheck;
  readonly log?: Logger;
  readonly now?: () => Date;
}

// Arma la aplicación con las mismas dependencias reales que server.ts. Por defecto usa un
// store en memoria nuevo, así cada prueba parte de un estado vacío, una comprobación de
// Redis que siempre responde disponible y un logger del service que no escribe.
export function buildApp(options: BuildAppOptions = {}): Express {
  const qrService = createQrService({
    store: options.store ?? createInMemoryQrStore(),
    config: loadQrConfig(),
    generateQrToken,
    generateQrDataUrl,
    now: options.now ?? (() => new Date()),
    log: options.log ?? (() => {}),
  });

  return createApp({ qrService, checkRedis: options.checkRedis ?? (async () => true) });
}
