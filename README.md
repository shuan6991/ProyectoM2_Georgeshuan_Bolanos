# MiniBlog API

## 1. Descripción del proyecto

MiniBlog es una API REST desarrollada con Node.js y Express. Permite administrar autores y publicaciones de un blog, guardando la información en una base de datos PostgreSQL.

El proyecto está organizado en rutas, controladores, servicios y modelos para mantener el código separado y más fácil de entender y mantener.

## 2. Requisitos y ejecución local

Antes de empezar necesitas:

- Node.js y npm.
- PostgreSQL.
- Git.

### Pasos para iniciar

1. Clona el repositorio y entra a la carpeta del proyecto:
  
   git clone URL_DEL_REPOSITORIO
   cd miniBlog

2. Instala las dependencias:

   npm install
   

3. Crea una base de datos y las tablas ejecutando el archivo SQL:

   psql -U postgres -f src/db/setup.sql

   El script crea la base de datos `mini_blog` y las tablas `authors` y `posts`.

4. Si quieres iniciar con algunos datos de ejemplo, ejecuta:

   psql -U postgres -d mini_blog -f src/db/seed.sql

5. Crea un archivo `.env` en la raíz del proyecto. Puedes tomar como referencia `.env.example`:

   PORT=

   DB_HOST=
   DB_PORT=
   DB_NAME=
   DB_USER=
   DB_PASSWORD=


   Cambia los valores por los datos de tu instalación de PostgreSQL. .

6. Inicia la API en modo desarrollo:

   npm run dev


   La API quedará disponible en `http://localhost:PUERTO DE TU SERVER`. Para comprobar que está funcionando, visita `http://localhost:PUERTO DE TU SERVER/healt`.

## 3. Ejecución de pruebas

Las pruebas están hechas con Vitest y Supertest. Antes de ejecutarlas, configura las variables de entorno y asegúrate de que PostgreSQL esté disponible y tenga la estructura y los datos que esperan las pruebas.

Ejecuta todas las pruebas con:

npm test -- --run


Para ejecutar las pruebas en modo interactivo:

npm test


**Importante:** las pruebas de autores y publicaciones hacen consultas y modificaciones en la base de datos. Es recomendable ejecutarlas sobre una base de datos destinada a pruebas, no sobre datos importantes.

## 4. Documentación OpenAPI

El proyecto tiene prevista la documentación en:

src/docs/openapi.yaml


El archivo debe contener la especificación OpenAPI para describir las rutas de la API. puedes abrir el YAML con un visor compatible con OpenAPI, por ejemplo el Swagger Editor:

https://editor.swagger.io/

Copia allí el contenido de `src/docs/openapi.yaml` para visualizar la documentación. Si el archivo está vacío, primero debes agregar la especificación OpenAPI.

## 5. Deployment en Railway

Para publicar el proyecto puedes usar Railway. La idea es desplegar la API como un servicio y agregar una base de datos PostgreSQL al mismo proyecto.

1. Sube el repositorio a GitHub.
2. En Railway, crea un proyecto y despliega el repositorio como un servicio.
3. Agrega el servicio PostgreSQL desde Railway.
4. En las variables del servicio de la API, configura las variables que utiliza el código:


   PORT=${{PORT}}
   DB_HOST=${{Postgres.PGHOST}}
   DB_PORT=${{Postgres.PGPORT}}
   DB_NAME=${{Postgres.PGDATABASE}}
   DB_USER=${{Postgres.PGUSER}}
   DB_PASSWORD=${{Postgres.PGPASSWORD}}


   `Postgres` debe coincidir con el nombre que tenga el servicio de base de datos en Railway. Puedes seleccionar las referencias a las variables desde el panel de Railway. El código de conexión utiliza `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER` y `DB_PASSWORD`; por eso se deben mapear las variables de PostgreSQL a esos nombres.

5. Ejecuta los scripts `src/db/setup.sql` y, si necesitas los datos de ejemplo, `src/db/seed.sql` sobre la base de datos de Railway. Para hacerlo, usa la conexión privada/interna de PostgreSQL desde un entorno que tenga acceso a la red privada de Railway.
6. Genera un dominio público para el servicio de la API desde la sección de Networking / Domains.



