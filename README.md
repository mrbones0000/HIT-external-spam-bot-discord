# Bulk Messaging Bot for Discord Applications

Este proyecto es un bot de Discord diseñado para **envío de mensajes masivos controlados** con fines legítimos, como **anuncios, notificaciones internas y pruebas de carga**, siempre bajo **consentimiento previo** y respetando los **límites de la API de Discord**.

---

## Propósito del proyecto

* Envío de mensajes a múltiples destinos **de forma regulada**
* Soporte para **opt-in** de usuarios o canales
* Uso exclusivo en **aplicaciones y servidores propios**
* Enfoque en **cumplimiento y buenas prácticas**

Este proyecto **no está destinado** a spam, acoso o abuso de plataformas.

---

## Características

* Envío masivo con **rate limiting configurable**
* Filtros por roles, canales o listas permitidas
* Mensajes programados
* Soporte para comandos slash
* Registro de envíos y errores
* Preparado para despliegue en entornos cloud

---

## Requisitos

* Node.js 18 o superior
* Bot de Discord creado en el Developer Portal
* Permisos adecuados en el servidor
* Canales o usuarios **con consentimiento**

---

## Configuración

### Variables de entorno

```env
TOKEN=token_del_bot
DEFAULT_DELAY=3000
```

### Parámetros principales

* **TOKEN**: Token del bot
* **DEFAULT_DELAY**: Tiempo en milisegundos entre mensajes para evitar rate limits

---

## Uso responsable

* El envío masivo **requiere consentimiento explícito**
* Se recomienda limitar el acceso a roles autorizados
* Respetar siempre los **Términos de Servicio de Discord**
* Usar delays adecuados para evitar bloqueos

---

## Casos de uso válidos

* Anuncios internos de servidores
* Notificaciones a equipos de trabajo
* Pruebas de estrés en entornos controlados
* Mensajes informativos con suscripción previa

---

## Casos de uso no permitidos

* Spam no solicitado
* Raids o flooding
* Automatización de cuentas de usuario
* Interacción con servidores sin autorización

---

## Despliegue

El proyecto es compatible con plataformas de hosting como Railway, siempre que se configuren correctamente las variables de entorno y se respeten los límites de envío.

---

## Responsabilidad

El autor no se responsabiliza del uso indebido del software. El usuario final es responsable de cumplir las políticas de Discord y la legislación aplicable.

---

## Autor

HIT

---

## Licencia

Uso permitido únicamente para fines legítimos y controlados.
