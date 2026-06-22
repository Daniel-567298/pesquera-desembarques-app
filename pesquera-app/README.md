# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
# Evaluación N°3: Programación Front End con React - Pesquera Talcahuano Sur SpA

## R1. Identificación de Elementos de React
En el desarrollo de este panel web se utilizaron los siguientes elementos de React:
* **Componentes**: Se crearon bloques reutilizables (`App`, `ListaDesembarques`, `FilaDesembarque`) para separar la lógica y la interfaz.
* **Props**: Se utilizaron para pasar información desde los componentes padres a los hijos (por ejemplo, pasando el arreglo de datos o las funciones para marcar prioridad hacia `FilaDesembarque`).
* **Estado con useState**: Se implementó para manejar variables reactivas que cambian en el tiempo: la lista de lotes, el texto del buscador, los IDs de los lotes prioritarios y los estados de carga/error.
* **useEffect**: Se utilizó para dos efectos secundarios: consumir la API REST al iniciar la aplicación y guardar los cambios en el Local Storage cada vez que se marca un lote como urgente.
* **JSX**: Se utilizó para escribir la estructura HTML de la tabla y los controles directamente dentro de los archivos JavaScript.
* **Manejo de eventos**: Se implementaron eventos como `onChange` en el campo de texto del filtro y `onClick` en los botones de prioridad para interactuar con el usuario.

### Sugerencia de IA (GitHub Copilot)
* **Sugerencia recibida**: Al escribir la función asíncrona para consumir la API de los desembarques, la IA sugirió agregar el bloque `finally { setLoading(false); }` al final del `try/catch`.
* **Decisión y justificación**: **Aceptada**. Decidí incorporarla porque es una excelente práctica de desarrollo seguro y experiencia de usuario. Asegura que el mensaje de "Cargando..." desaparezca independientemente de si la petición a la API fue exitosa o si ocurrió un error en el servidor.

---

## R7. Análisis con Herramienta de IA (SonarLint)
Durante la codificación del panel, se utilizó la extensión SonarLint en Visual Studio Code para asegurar la calidad y seguridad del código, encontrando y corrigiendo los siguientes elementos:

1. **Hallazgo (Code Smell)**: *"Remove this unused import of 'React'"* o *"React is defined but never used"*.
   * **Corrección aplicada**: A partir de React 17, ya no es obligatorio importar React para usar JSX. Se eliminó la línea `import React from 'react';` en la parte superior de los componentes `ListaDesembarques.jsx` y `FilaDesembarque.jsx` para mantener el código más limpio y eficiente.

2. **Hallazgo (Vulnerabilidad)**: Riesgo de inyección al confiar ciegamente en la entrada del usuario en el campo de búsqueda.
   * **Corrección aplicada**: En el componente `ListaDesembarques`, en lugar de guardar directamente `e.target.value` en el estado del filtro, se aplicó un saneamiento usando una expresión regular (`textoSaneado = textoIngresado.replace(/[^a-zA-Z0-9 ]/g, "");`). Esto evita que un usuario malintencionado pueda ingresar caracteres especiales que rompan la aplicación o ejecuten código no deseado, cumpliendo con las buenas prácticas de desarrollo seguro.