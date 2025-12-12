/**
 * Función para validar el perfil de un usuario
 * @param {Object} usuario - Objeto de usuario con propiedades nombre, edad, y email
 * @returns {Object} - Objeto con el resultado de la validación
 */
function validarPerfilUsuario(usuario) {
  // Verificar que el usuario no sea nulo
  if (!usuario) {
    throw new Error('Usuario no puede ser nulo');
  }

  // Verificar que la propiedad nombre esté definida
  if (usuario.nombre === undefined) {
    throw new Error('La propiedad nombre debe estar definida');
  }

  // Verificar que la edad sea mayor a 18
  if (usuario.edad !== undefined && usuario.edad <= 18) {
    throw new Error('La edad debe ser mayor a 18');
  }

  // Verificar que el email contenga el símbolo "@"
  if (usuario.email !== undefined && !usuario.email.includes('@')) {
    throw new Error('El email debe contener el símbolo @');
  }

  return {
    valido: true,
    usuario: usuario
  };
}

module.exports = { validarPerfilUsuario };
