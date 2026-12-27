# Política de privacidad de WRAITH

Página estática de RAMSOX STUDIOS, con contacto ramsodev23@gmail.com.

## Archivos

- `index.html` contiene toda la página y sus estilos. Puedes abrirlo directamente en el navegador para revisarlo.
- `.nojekyll` permite servir los archivos sin procesamiento de Jekyll.

## Publicar en GitHub Pages

1. Crea un repositorio público dedicado a esta página, por ejemplo `wraith-privacy`.
2. Sube estos archivos en la raíz del repositorio. `index.html` debe quedar al primer nivel.
3. En el repositorio abre **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona la rama **main** y la carpeta **/(root)**, y guarda.
6. Espera a que GitHub muestre el enlace publicado y comprueba que abra sin iniciar sesión.

Puedes subir `index.html` aunque la interfaz de archivos oculte `.nojekyll`. Esta página no depende de un generador de sitios.

## Después de publicar

La URL que GitHub indique será la que corresponda usar en Play Console. Para la solicitud de eliminación de datos se puede añadir `#seccion-9` a esa misma URL.

El juego 1.0.3 todavía enlaza la página anterior de ChatGPT Sites. Cuando tengas la URL de GitHub Pages, habrá que actualizar ese enlace en Godot y exportar una nueva versión. Mantén accesible la página anterior mientras haya versiones del juego que la utilicen.

Sube solo los archivos de esta carpeta. No hace falta subir el proyecto del juego, sus compilaciones, el código de demostración ni las claves de firma.

La página no añade JavaScript, formularios, cookies, fuentes ni imágenes externas. Incluye enlaces a las políticas de los proveedores y al correo de contacto. GitHub puede registrar datos técnicos de las visitas conforme a sus propias políticas.
