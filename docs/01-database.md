Lee docs/01-database.md

Crea el proyecto NestJS + Prisma conectado a XAMPP MySQL/MariaDB con DATABASE_URL apuntando a barber_app.

Datos de conexión (usa .env):
DATABASE_URL="mysql://root:@127.0.0.1:3306/barber_app"

Tareas:
1) Inicializa NestJS y configura @nestjs/config (ConfigModule global) para leer .env y asegurar que DATABASE_URL exista.
2) Instala Prisma:
   - npm i prisma @prisma/client
   - npx prisma init
3) Configura prisma/schema.prisma:
   - datasource provider = "mysql"
   - url = env("DATABASE_URL")
   - generator client = "prisma-client-js"
4) Introspección:
   - npx prisma db pull
   - npx prisma generate
5) Crea PrismaModule + PrismaService (patrón estándar Nest) y enableShutdownHooks.
6) Agrega Swagger y un endpoint GET /health.
7) Desarrollo incremental: crea el primer módulo CRUD (Controller -> Service -> Prisma) usando la tabla REAL:
   - Tabla: providers
   - DTOs con class-validator
   - Manejo de errores con HttpException / NotFound, etc.
8) Agrega scripts npm:
   - prisma:pull, prisma:generate, start:dev
9) Deja el proyecto listo para ir agregando módulos uno por uno.

Reglas:
- No inventes tablas ni entidades.
- No uses `prisma migrate dev` (solo `prisma db pull` y `prisma generate`).
- No borrar/resetear la BD ni cambiar su estructura.
- Agrega Swagger + GET /health.
- Crea PrismaModule + PrismaService y úsalo en el CRUD.
- Al final, dame los comandos exactos para correrlo y probarlo.
