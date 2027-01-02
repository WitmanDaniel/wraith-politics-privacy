# RAMSOX STUDIOS

Sitio oficial de RAMSOX STUDIOS publicado con GitHub Pages en https://ramsoxstudios.top/.

La portada reúne el catálogo, el estudio y soporte. Cada juego tiene su propia carpeta. WRAITH cuenta con su presentación en /wraith/, privacidad y condiciones en /wraith/privacy/ e invitaciones en /join/.

Los enlaces antiguos a secciones de privacidad en la raíz siguen llevando a la sección correspondiente de /wraith/privacy/. La invitación mantiene el código en el fragmento de la URL y no consulta salas ni pide contraseñas.

El contenido visual procede del logo del estudio y del propio juego. La página no usa fuentes, analítica ni bibliotecas externas. Guarda únicamente la preferencia de idioma en el navegador. El acceso al juego requiere pulsar el botón de apertura.

Para añadir otro juego, crea su carpeta y una entrada en la sección Juegos de index.html. Conserva CNAME y las rutas existentes.

Los estilos compartidos viven en assets/site.css. El idioma español o inglés se detecta en assets/site.js y se puede cambiar con ES y EN. La página de privacidad conserva su texto en español.

Antes de publicar, comprueba las páginas en escritorio y celular, las invitaciones válidas y sin código, la copia del código y los enlaces legales.

## Identidad visual actualizada

La fuente de todos los textos es Wraith UI, la misma fuente personalizada del juego, alojada en assets/wraith-ui.ttf. La paleta usa negro, blanco, azul #254eff y amarillo #ffe735.

El logo monocromo del carnero, las letras de Ramsox y los iconos proceden de los recursos del juego. Los originales editables permanecen en el proyecto de WRAITH. Las capturas muestran el juego actual, incluido el puesto y la rueda de emotes.

assets/motion.js dibuja la animación del menú y el tilt del logo en dos canvas pequeños. El fondo tiene 24 frames tomados de las capas Trama y Destellos del archivo de LibreSprite aprobado. Se actualiza cada 270 ms, se detiene al salir de pantalla o al ocultar la pestaña y muestra una imagen fija con prefers-reduced-motion. El sitio funciona con el logo estático si JavaScript está desactivado.

La página de privacidad usa assets/legal.css para facilitar la lectura y la impresión. El rediseño conserva el contenido legal y las direcciones de privacidad, condiciones e invitaciones.
