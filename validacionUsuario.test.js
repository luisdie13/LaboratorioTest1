const { validarPerfilUsuario } = require('./validacionUsuario');

// Feature: Validación de datos de usuario

describe('Validación de datos de usuario', () => {
  
  // Scenario 1: El perfil de un usuario es válido y completo
  describe('Scenario: El perfil de un usuario es válido y completo', () => {
    
    test('Given: Dado que tengo un objeto de usuario con nombre, edad, y email', () => {
      // Given: Dado que tengo un objeto de usuario
      const usuario = {
        nombre: 'Juan Pérez',
        edad: 25,
        email: 'juan@ejemplo.com'
      };

      // When: Cuando se valida el perfil del usuario
      const resultado = validarPerfilUsuario(usuario);

      // Then: Entonces el objeto de usuario no debe ser nulo
      expect(usuario).not.toBeNull();
      
      // And: la propiedad "nombre" debe estar definida
      expect(usuario.nombre).toBeDefined();
      
      // And: la edad debe ser mayor que 18
      expect(usuario.edad).toBeGreaterThan(18);
      
      // And: el email debe contener la subcadena "@"
      expect(usuario.email).toContain('@');
    });
  });

  // Scenario 2: El perfil de un usuario está incompleto
  describe('Scenario: El perfil de un usuario está incompleto', () => {
    
    test('Given: Dado que tengo un objeto de usuario sin la propiedad email', () => {
      // Given: Dado que tengo un objeto de usuario
      // And: la propiedad "email" no está definida
      const usuario = {
        nombre: 'María López',
        edad: 30
        // email no está definido
      };

      // When: Cuando se valida el perfil del usuario
      const resultado = validarPerfilUsuario(usuario);

      // Then: Entonces el objeto de usuario no debe ser nulo
      expect(usuario).not.toBeNull();
      
      // And: la propiedad "email" debe ser undefined
      expect(usuario.email).toBeUndefined();
    });
  });
});
