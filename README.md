# Neovim Knowledge Base

Repositorio de conocimiento que describe el comportamiento de Neovim.

El contenido explica cómo interactúan los componentes del sistema, cómo cambia su estado y qué comportamiento emerge de esas interacciones.

No es una guía de uso ni una colección de soluciones.

## Propósito

Describir comportamiento que no es evidente al observar el código o la configuración de forma aislada.

El enfoque está en:

- interacción entre componentes
- evolución del estado
- efectos de contexto
- relación entre subsistemas

Cada documento debe ser comprensible por sí mismo.

## Contenido

El repositorio está compuesto por documentos independientes.

Cada documento:

- describe un concepto claro
- utiliza terminología técnica precisa
- no depende de otros documentos para ser entendido
- evita instrucciones y recomendaciones

El contenido no está organizado como un flujo de aprendizaje.

## Exclusiones

Este repositorio no incluye:

- tutoriales
- pasos a seguir
- recomendaciones
- resolución de problemas
- explicaciones orientadas a resultados

El contenido no indica qué hacer.

## Estructura

```text
content/
├── knowledge/
│   ├── flujos/
│   ├── comportamientos/
│   ├── entidades/
│   └── contexto/
├── meta/
└── attachments/
```

- `knowledge/` contiene el conocimiento del sistema
- `meta/` contiene reglas del repositorio
- `attachments/` contiene recursos de apoyo

La estructura agrupa tipos de conocimiento, no secuencias de uso.

## Lectura

No existe un orden definido.

Los documentos pueden leerse de forma independiente.
Las relaciones entre conceptos se establecen mediante enlaces cuando es necesario.

## Contribuciones

Antes de contribuir, revisar:

- `content/meta/contributing.md`
- `content/meta/editorial-guidelines.md`

Una contribución es válida si:

- describe comportamiento del sistema
- es autocontenida
- no duplica contenido existente
- mantiene lenguaje descriptivo y no prescriptivo

Las contribuciones se evalúan por consistencia con el sistema.

## Uso local

```bash
git clone https://github.com/ColombiaDevs/neovim-knowledge.git
```

El repositorio puede abrirse en cualquier editor de texto o en herramientas como Obsidian.

## Visualización

```bash
npm install
npx quartz build --serve
```

## Licencia

- Código: MIT
- Contenido: CC0

## Alcance

El repositorio describe comportamiento relacionado con:

- buffers y ventanas
- eventos y automatización
- entrada y resolución de keymaps
- carga de configuración
- interacción entre componentes

## Nota final

El repositorio describe el sistema como se observa.
No describe cómo debe utilizarse.
