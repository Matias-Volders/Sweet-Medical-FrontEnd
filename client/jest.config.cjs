const path = require('path')

module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/__mocks__/setupTests.cjs'],
  moduleNameMapper: {
    // CSS e imágenes
    '\\.(css|less|scss)$': '<rootDir>/src/__mocks__/fileMock.cjs',
    '\\.(png|jpg|svg)$':   '<rootDir>/src/__mocks__/fileMock.cjs',

    // Resuelve los imports relativos profundos que usan la estructura real del proyecto
    // PacienteBuscar importa desde '../../../context/CarritoContext'
    // PrivateRoute importa desde '../context/AuthContext'
    // Mapeamos esos paths a los archivos reales en nuestro src/
    '^../../../context/CarritoContext$': '<rootDir>/src/context/CarritoContext.jsx',
    '^../../context/CarritoContext$':    '<rootDir>/src/context/CarritoContext.jsx',
    '^../context/AuthContext$':          '<rootDir>/src/context/AuthContext.jsx',
    '^../../context/AuthContext$':       '<rootDir>/src/context/AuthContext.jsx',
  },
  transform: {
    '^.+\\.[jt]sx?$': 'babel-jest',
  },
  testMatch: ['**/tests/**/*.test.[jt]s?(x)'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx}',
    '!src/__mocks__/**',
  ],
}
