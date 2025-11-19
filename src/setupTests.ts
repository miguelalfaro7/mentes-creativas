// src/setupTests.ts
import '@testing-library/jest-dom';
import { TextEncoder, TextDecoder } from 'util';

// Polyfill para TextEncoder/TextDecoder (necesario para react-router)
(global as any).TextEncoder = TextEncoder;
(global as any).TextDecoder = TextDecoder;

// Mock de localStorage
const localStorageMock = {
  getItem: (key: string): string | null => null,
  setItem: (key: string, value: string): void => {},
  removeItem: (key: string): void => {},
  clear: (): void => {},
  length: 0,
  key: (index: number): string | null => null,
};

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
  writable: true,
});

// Mock de sessionStorage
Object.defineProperty(window, 'sessionStorage', {
  value: localStorageMock,
  writable: true,
});

// Mock de matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => true,
  }),
});

// Mock de IntersectionObserver
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  takeRecords() {
    return [];
  }
  unobserve() {}
} as any;

// Mock de ResizeObserver
global.ResizeObserver = class ResizeObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
} as any;

// Mock COMPLETO de WebGL para Three.js
const mockWebGLRenderingContext = {
  canvas: document.createElement('canvas'),
  drawingBufferWidth: 800,
  drawingBufferHeight: 600,
  
  // CRÍTICO: getSupportedExtensions debe retornar un array vacío
  getSupportedExtensions: () => [],
  
  // Métodos básicos
  getExtension: () => ({
    loseContext: () => {},
  }),
  getParameter: (param: number) => {
    // Simular parámetros comunes de WebGL
    if (param === 0x8B4C) return 16; // MAX_VERTEX_UNIFORM_VECTORS
    if (param === 0x8DFD) return 16; // MAX_FRAGMENT_UNIFORM_VECTORS
    if (param === 0x8872) return 16; // MAX_VARYING_VECTORS
    if (param === 0x0D33) return 16384; // MAX_TEXTURE_SIZE
    if (param === 0x8869) return 16; // MAX_VERTEX_TEXTURE_IMAGE_UNITS
    if (param === 0x8B4D) return 16; // MAX_TEXTURE_IMAGE_UNITS
    if (param === 0x84E8) return 32; // MAX_COMBINED_TEXTURE_IMAGE_UNITS
    if (param === 0x8DFB) return 8; // MAX_VERTEX_ATTRIBS
    if (param === 0x1F00) return 'WebKit'; // VENDOR
    if (param === 0x1F01) return 'WebKit WebGL'; // RENDERER
    if (param === 0x1F02) return 'WebGL 1.0'; // VERSION
    return null;
  },
  getContextAttributes: () => ({
    alpha: true,
    antialias: true,
    depth: true,
    failIfMajorPerformanceCaveat: false,
    powerPreference: 'default',
    premultipliedAlpha: true,
    preserveDrawingBuffer: false,
    stencil: false,
  }),
  
  // FUNCIÓN CRÍTICA
  getShaderPrecisionFormat: () => ({
    precision: 23,
    rangeMin: 127,
    rangeMax: 127,
  }),
  
  // Otros métodos necesarios
  createShader: () => ({}),
  shaderSource: () => {},
  compileShader: () => {},
  getShaderParameter: () => true,
  createProgram: () => ({}),
  attachShader: () => {},
  linkProgram: () => {},
  getProgramParameter: () => true,
  getProgramInfoLog: () => '',
  getShaderInfoLog: () => '',
  useProgram: () => {},
  createBuffer: () => ({}),
  bindBuffer: () => {},
  bufferData: () => {},
  createTexture: () => ({}),
  bindTexture: () => {},
  texImage2D: () => {},
  texParameteri: () => {},
  createFramebuffer: () => ({}),
  bindFramebuffer: () => {},
  framebufferTexture2D: () => {},
  checkFramebufferStatus: () => 0x8CD5, // FRAMEBUFFER_COMPLETE
  viewport: () => {},
  clear: () => {},
  clearColor: () => {},
  clearDepth: () => {},
  clearStencil: () => {},
  enable: () => {},
  disable: () => {},
  depthFunc: () => {},
  depthMask: () => {},
  depthRange: () => {},
  blendFunc: () => {},
  blendEquation: () => {},
  cullFace: () => {},
  frontFace: () => {},
  lineWidth: () => {},
  polygonOffset: () => {},
  scissor: () => {},
  getAttribLocation: () => 0,
  getUniformLocation: () => ({}),
  vertexAttribPointer: () => {},
  enableVertexAttribArray: () => {},
  disableVertexAttribArray: () => {},
  drawArrays: () => {},
  drawElements: () => {},
  finish: () => {},
  flush: () => {},
  deleteShader: () => {},
  deleteProgram: () => {},
  deleteBuffer: () => {},
  deleteTexture: () => {},
  deleteFramebuffer: () => {},
  deleteRenderbuffer: () => {},
  isContextLost: () => false,
};

HTMLCanvasElement.prototype.getContext = function(contextId: string) {
  if (contextId === 'webgl' || contextId === 'webgl2' || contextId === 'experimental-webgl') {
    return mockWebGLRenderingContext as any;
  }
  return null;
} as any;

// Suprimir warnings y errores específicos
const originalError = console.error;
const originalWarn = console.warn;

beforeAll(() => {
  console.error = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('Warning: ReactDOM.render') ||
       args[0].includes('Warning: useLayoutEffect') ||
       args[0].includes('Not implemented: HTMLFormElement.prototype.submit') ||
       args[0].includes('THREE.WebGLRenderer: Error creating WebGL context') ||
       args[0].includes('Error creating WebGL context'))
    ) {
      return;
    }
    originalError.call(console, ...args);
  };

  console.warn = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('THREE.WebGL')
    ) {
      return;
    }
    originalWarn.call(console, ...args);
  };
});

afterAll(() => {
  console.error = originalError;
  console.warn = originalWarn;
}); 