# Tema de WordPress — Colegio London (Centro Educacional)

Este directorio contiene la conversión completa de la plantilla React de **Colegio London** a un tema clásico de **WordPress** **100% personalizable** desde el panel de administración.

## 100% Personalizable desde WordPress (`Apariencia > Personalizar`)

Al entrar a **Apariencia > Personalizar > 🏛️ Colegio London (Editar Plantilla)** encontrarás **11 secciones** para editar el contenido sin tocar código:

1. **1. Identidad, Contacto y Footer**: Nombre y subtítulo del colegio, tamaño del escudo (pequeño, mediano o grande; el mediano es el tamaño actual y el archivo vectorial no se deforma), año de admisión, teléfono, WhatsApp, preguntas del asistente (hasta 8; una pregunta vacía oculta ese cupo), correo, dirección única (San José de la Estrella #603, La Florida), horarios, redes sociales (Instagram, TikTok, YouTube, X y Facebook; si la URL queda vacía el botón no se muestra; la barra puede ir arriba, al medio o abajo, y al medio es la posición de partida), descripción del pie de página, insignia RBD y URL del mapa de Google Maps.
2. **2. Hero & Carrusel Principal**: Textos del badge superior, botones de acción y los **3 slides completos** (Título, Subtítulo e Imagen de fondo desde la Biblioteca de Medios).
3. **3. Barra de Estadísticas (Métricas)**: Los 4 indicadores y sus etiquetas (`550+ Alumnos`, `3 Modalidades TP`, `75+ Profesionales`, `30+ Años en La Florida`).
4. **4. Oferta Formativa (Niveles)**: Subtítulo, título general y las **4 tarjetas** (`Enseñanza Pre Básica` NT1 y NT2, `Enseñanza Básica`, `Enseñanza Media`, `Formación de Adultos`) con título, etiqueta, descripción, color, fotografía, 3 viñetas y botón.
5. **5. Palabras de Dirección**: Fotografía, cita destacada, saludo, párrafos del mensaje, nombre, cargo y botón.
6. **6. Sellos Educativos**: Títulos y descripciones de los pilares formativos. Hay 4 de partida y se pueden completar hasta 12; un título vacío no se muestra.
7. **7. Accesos Frecuentes**: Títulos, subtítulos y enlaces de los 4 portales (`UTP`, `Estudiantes`, `Convivencia`, `Apoderados`).
8. **8. Admisión (CTA) y Sección Contacto**: Etiqueta, título, subtítulo, los **3 pasos de postulación**, botones y encabezados de contacto.
9. **9. Galería de Imágenes**: Textos, categorías y fotografías del álbum institucional.
10. **10. Programa de Integración (PIE)**: Textos del banner y de la página `/pie`.
11. **11. Fotografías por año**: Título, recuadro de años y hasta 12 años. En cada año, un curso por línea con el formato `Nombre | Profesor jefe`. Un año vacío no se muestra. La sección aparece en `/galeria`.

## Oferta formativa vigente

Estos nombres son los que pidió el colegio. No intercambiarlos:

- **Enseñanza Pre Básica:** NT1 y NT2.
- **Enseñanza Media Técnico-Profesional:** 3 **modalidades** (Gastronomía, Recursos Humanos y Contabilidad). No se llaman especialidades.
- **Jornada vespertina:** 2 **especialidades** (Cuidados del Adulto Mayor y Manipulación de Alimentos).
- **Sede:** una sola, San José de la Estrella #603, La Florida.
- **Página PIE:** `/pie`, Programa de Integración Escolar desde Pre Básica hasta IV° Medio.

## Páginas del tema

`Inicio`, `Corporación`, `Admisión`, `Sellos`, `PIE` (`page-pie.php`), `Comunidad`, `Galería` y `Contacto`.

## Bandeja de Entrada de Consultas (`📩 Mensajes Web`)

Cada vez que un apoderado o estudiante envía el formulario de contacto:
- Se envía un correo electrónico mediante `wp_mail()`.
- **Además, queda guardado automáticamente en el menú lateral de WordPress (`📩 Mensajes Web`)** para que nunca se pierda ninguna consulta de admisión.

## Asistente

El botón verde abre el asistente. En la sección 1 se editan hasta 8 preguntas. Si el visitante escribe una igual, responde el texto guardado. Las otras consultas las responde la IA. Para eso hay que definir `XAI_API_KEY` en `wp-config.php` y, en el sitio de Netlify, la misma variable de entorno. Sin esa clave, el asistente sigue respondiendo las preguntas guardadas y ofrece WhatsApp para el resto.

## WordPress en esta máquina

El tema de esta carpeta es el tema del colegio. WordPress se instala al lado, en `wordpress/` (esa carpeta no se sube a git), y el tema queda enlazado como `london-college`.

```bash
brew install php mariadb wp-cli
bash scripts/setup-local-wordpress.sh
php -S 127.0.0.1:8080 -t wordpress scripts/wordpress-router.php
```

El sitio queda en http://127.0.0.1:8080 y el panel en http://127.0.0.1:8080/wp-admin. El usuario y la contraseña se escriben en `wordpress/LOCAL-ADMIN.txt` la primera vez. Desde **Apariencia → Personalizar → Colegio London** se editan las 11 secciones.

## Cómo instalar en WordPress

1. Si aún no tienes WordPress, descárgalo en [WordPress.org](https://wordpress.org/).
2. En el panel de administración de WordPress, ve a **Apariencia > Temas > Añadir nuevo > Subir tema**.
3. Selecciona el archivo `london-college-theme.zip`.
4. Haz clic en **Instalar ahora** y luego en **Activar**.
