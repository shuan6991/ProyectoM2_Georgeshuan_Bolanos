
INSERT INTO authors (name, email, bio) VALUES
    ('Georgeshuan Bolaños', 'georgeshuan@correo.com', 'Ingeniero en sistemas con énfasis en desarrollo backend y arquitectura de bases de datos.'),
    ('Valentina Restrepo', 'valentina.restrepo@correo.com', 'Desarrolladora full-stack especializada en aplicaciones web modernas, APIs REST y experiencia de usuario.'),
    ('Mateo Quintero', 'mateo.quintero@correo.com', 'Arquitecto de software y divulgador técnico apasionado por el código limpio, cloud computing y sistemas distribuidos.'),
    ('Camila Montoya', 'camila.montoya@correo.com', 'Ingeniera de datos enfocada en modelado relacional, optimización de consultas SQL y analítica aplicada.');


 INSERT INTO posts (author_id, title, content, published) VALUES
    (1, 'Primeros pasos con pools de conexión en PostgreSQL', 'Aprende cómo reutilizar conexiones de forma segura y eficiente en aplicaciones backend con Node.js.', TRUE),
    (2, 'Guía práctica para diseñar APIs REST limpias', 'Buenas prácticas de rutas, códigos de estado HTTP y validación de datos para servicios web escalables.', TRUE),
    (3, 'Introducción a arquitecturas orientadas a eventos', 'Cuándo conviene desacoplar procesos mediante eventos y qué trade-offs considerar en sistemas distribuidos.', FALSE),
    (4, 'Cómo leer un EXPLAIN ANALYZE sin morir en el intento', 'Identifica escaneos secuenciales costosos, joins pesados y oportunidades reales de indexación en SQL.', TRUE),
    (1, 'Qué hace realmente ON DELETE CASCADE en Postgres', 'Revisa cómo funciona el borrado en cascada entre tablas relacionadas y cuándo evitar sorpresas en producción.', TRUE),
    (2, 'Manejo de estados y formularios en interfaces web', 'Estrategias sencillas para mantener la interfaz predecible frente a errores de red y cargas asíncronas.', FALSE),
    (3, 'Borrador: patrones de reintento y backoff exponencial', 'Notas preliminares sobre cómo diseñar reintentos seguros ante fallos temporales sin saturar servicios.', FALSE);