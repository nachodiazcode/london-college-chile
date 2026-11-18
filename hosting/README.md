# Publicación en cPanel — colegiolondon.cl

Migrado el 3 de noviembre de 2026. La web React se compila con Vite; el backend PHP reemplaza las funciones y el almacenamiento de Netlify.

## Distribución instalada

- `/home/colegiol/public_html/`: contenido de `dist/`, más `.htaccess` y `api/` (`index.php`, `media.php`, `contact.php`, `ai.php`) de esta carpeta.
- `/home/colegiol/london-private/`: `content.json`, `schema.json`, `media/` (fotografías subidas por año y galería), `inbox/`, `config.php`, bloqueo de publicación y contadores de acceso. Está fuera de la raíz pública.
- `/home/colegiol/respaldo-public_html-20261103.zip`: copia previa de la carpeta pública.

No subir `config.php`, contraseñas, cookies ni paquetes con credenciales a Git. La configuración privada usa el usuario de edición existente, un hash de su contraseña y un secreto aleatorio para firmar sesiones; no usa la contraseña de cPanel.

## Actualizaciones

1. Ejecutar `npm run build`. La dirección canónica es `https://colegiolondon.cl`.
2. Subir el contenido de `dist/` a `public_html/`, conservando el backend PHP y `.htaccess`.
3. Para actualizar el backend, subir los archivos correspondientes de `hosting/public_html/`.
4. **Conservar siempre `london-private/content.json`, `london-private/media/` y `config.php`**: contienen los cambios publicados, las fotografías subidas por año y el acceso existente. El esquema está en `hosting/schema.json` y se debe mantener alineado con `netlify/lib/content-schema.mjs`.
5. No aplicar las reglas de `netlify.toml` al servidor Apache; las equivalentes están en `.htaccess`.

El editor está en `/personalizar`. El backend mantiene cookies HttpOnly/Secure/SameSite, verificación de origen, validación de contenidos, límite de tamaño, límite de intentos y control de conflictos entre publicaciones. Los datos se reemplazan de forma atómica bajo un bloqueo.

## Validación realizada

- Compilación TypeScript y Vite.
- Sintaxis PHP.
- Pruebas locales y en el dominio: lectura del contenido, acceso correcto e incorrecto, cierre de sesión, cookies seguras, bloqueo de publicación anónima, verificación de origen, rechazo de contenido inválido, guardado y conflicto de versiones.
- Respuestas de preguntas frecuentes del asistente.

## Formulario y bandeja compartida

`POST /api/contact` valida el formulario y guarda cada consulta en un archivo privado de `london-private/inbox/`. El visitante ve confirmación solo después del registro. Las consultas no se mezclan con `content.json`, no dependen de localStorage y no se incluyen en publicaciones de contenido.

`GET /api/contact` requiere sesión de edición y devuelve las últimas 500 consultas. `GET /api/contact?id=REFERENCIA` permite revisar una consulta específica sin recuperar otras. La bandeja del editor se carga desde el servidor y tiene un botón de actualización. Se eliminaron las consultas ficticias de demostración.

El formulario tiene control de origen, tamaño, campos obligatorios, correo válido, caracteres de cabecera, trampa para bots y límite de cinco intentos por minuto y dirección IP. Los archivos privados se escriben de forma atómica con permisos 0600. La interfaz conserva los campos si el envío falla y bloquea envíos mientras hay uno pendiente.

## Correo e IA

Copiar `integrations.php.example` como `/home/colegiol/london-private/integrations.php`, completar las opciones necesarias y dejar permisos 0600. **Nunca poner ese archivo con valores reales en public_html, Git ni en el bundle.**

- `contact_email`: dirección activa que recibirá los avisos. El aviso usa el correo del visitante solo como Reply-To validado. La consulta siempre se conserva aunque el correo falle. `queued` significa aceptado por el servidor de envío, no entrega confirmada al buzón. Verificar destino y entregabilidad en cPanel.
- `xai_key`: clave existente de xAI. También se admite la variable de entorno `XAI_API_KEY`. El asistente primero responde las preguntas frecuentes y luego llama a la API Responses de xAI con `grok-4.7`, `store: false`, límite de respuesta y tiempo de espera. Envía los datos institucionales publicados, excluyendo imágenes, y la consulta del visitante. Si falta la clave o la API falla, deriva a WhatsApp. La clave nunca se devuelve al navegador.

El hosting requiere PHP con mbstring e iconv; las respuestas de IA requieren cURL. Los avisos por correo usan `mail()` del hosting.

**Estado al publicar esta corrección:** formulario y bandeja privados operativos, comprobados con consultas técnicas. Destinatario de correo pendiente de confirmar; IA pendiente de una clave autorizada. No se afirma entrega por correo ni respuesta de IA mientras falten esos datos.

## Pruebas

```bash
python3 hosting/tests/test_contact.py
```

Las pruebas levantan un servidor PHP local con almacenamiento y usuario de prueba temporales. Verifican persistencia, privacidad, lectura por referencia, validación, rechazo de inyección de cabeceras, origen, límite de tamaño e intentos, honeypot y respuestas FAQ sin clave. No envían correos reales.

La versión WordPress queda disponible en `wp-theme/`, pero no se instaló ni sustituyó la versión React publicada.
