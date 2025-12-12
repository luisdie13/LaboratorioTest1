# Laboratorio 1 - Validación de Datos de Usuario con Jest

## Descripción
Este proyecto implementa pruebas unitarias utilizando Jest siguiendo la metodología BDD (Behavior-Driven Development) con sintaxis Gherkin para validar datos de usuario.

## Estructura del Proyecto
```
Laboratorio1/
├── package.json                    # Configuración del proyecto y dependencias
├── validacionUsuario.js           # Función de validación de usuario
├── validacionUsuario.test.js      # Pruebas unitarias con Jest
└── README.md                      # Este archivo
```

## Escenarios de Prueba

### Feature: Validación de datos de usuario

#### Scenario 1: El perfil de un usuario es válido y completo
```gherkin
Given Dado que tengo un objeto de usuario
And el usuario tiene las propiedades "nombre", "edad", y "email"
When Cuando se valida el perfil del usuario
Then Entonces el objeto de usuario no debe ser nulo
And la propiedad "nombre" debe estar definida
And la edad debe ser mayor que 18
And el email debe contener la subcadena "@"
```

#### Scenario 2: El perfil de un usuario está incompleto
```gherkin
Given Dado que tengo un objeto de usuario
And la propiedad "email" no está definida
When Cuando se valida el perfil del usuario
Then Entonces el objeto de usuario no debe ser nulo
And la propiedad "email" debe ser undefined
```

## Instalación

1. Instalar las dependencias:
```bash
npm install
```

## Ejecución de Pruebas

Para ejecutar todas las pruebas:
```bash
npm test
```

## Matchers de Jest Utilizados

- `expect().not.toBeNull()` - Verifica que un valor no sea nulo
- `expect().toBeDefined()` - Verifica que una propiedad esté definida
- `expect().toBeGreaterThan()` - Verifica que un número sea mayor que otro
- `expect().toContain()` - Verifica que una cadena contenga una subcadena
- `expect().toBeUndefined()` - Verifica que una propiedad sea undefined

## Resultados Esperados

✅ Test Suites: 1 passed
✅ Tests: 2 passed
✅ Tiempo: ~0.4s
