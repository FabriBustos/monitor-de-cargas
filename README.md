# Monitor de cargas · Simulador de alarmas

**Ingeniería Web III · Proyecto original en equipo de tres · Demo independiente de Fabricio Bustos**

En el proyecto de la facultad trabajé en el monitoreo de órdenes, las alarmas de temperatura, las notificaciones por correo y la optimización de consultas. El sistema original usaba Java, Spring Boot, Vue y MySQL.

Acá recreé dos decisiones de mi parte del trabajo con JavaScript y datos simulados. Esta versión no contiene el repositorio del equipo, datos reales, integraciones industriales ni envíos de correo.

## Probar en un minuto

1. Descargá el repositorio y abrí [index.html](index.html) en el navegador. No requiere instalación.
2. Presioná **Simular pico**. Las siguientes tres lecturas superan el umbral ficticio de 40 °C.
3. Observá que se registra una sola alarma. Esperá a que baje la temperatura y presioná **Aceptar alarma**.
4. Simulá otro pico para comprobar que el monitor admite un nuevo aviso.

## Qué se prueba

| Situación | Resultado esperado |
| --- | --- |
| Hay una petición en curso | El ciclo siguiente se omite |
| Falla la lectura | Se libera el bloqueo para reintentar |
| La temperatura coincide con el umbral | No se crea una alarma |
| Se repiten picos mientras hay una alarma pendiente | Se conserva el aviso existente |

Con Node.js 22, ejecutá `node --test monitor.test.js`. Los estados viven en memoria y se reinician al recargar.

[Motor de monitoreo](monitor.js) · [Pruebas](monitor.test.js)
