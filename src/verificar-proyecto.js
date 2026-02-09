// Script para verificar que todos los archivos estén en su lugar
// Ejecuta: node verificar-proyecto.js

import fs from 'fs';
import path from 'path';

const archivosRequeridos = [
  'index.html',
  'package.json',
  'vite.config.js',
  'tsconfig.json',
  '.gitignore',
  'README.md',
  'public/goose.png',
  'src/main.tsx',
  'src/App.tsx',
  'src/styles/globals.css',
  'src/components/Navigation.tsx',
  'src/components/HeroSection.tsx',
  'src/components/Portfolio.tsx',
  'src/components/About.tsx',
  'src/components/Resume.tsx',
  'src/components/Blog.tsx',
  'src/components/Footer.tsx',
  'src/components/DancingGoose.tsx',
  'src/components/ThreeBackground.tsx',
  'src/components/ThreeBackgroundPortfolio.tsx',
  'src/components/ui/button.tsx',
  'src/components/ui/card.tsx',
];

console.log('🔍 Verificando estructura del proyecto...\n');

let errores = 0;
let exitos = 0;

archivosRequeridos.forEach((archivo) => {
  const existe = fs.existsSync(archivo);
  
  if (existe) {
    console.log(`✅ ${archivo}`);
    exitos++;
  } else {
    console.log(`❌ ${archivo} - ¡FALTA!`);
    errores++;
  }
});

console.log('\n' + '='.repeat(50));
console.log(`📊 Resultados:`);
console.log(`   ✅ Archivos encontrados: ${exitos}/${archivosRequeridos.length}`);
console.log(`   ❌ Archivos faltantes: ${errores}`);
console.log('='.repeat(50));

if (errores === 0) {
  console.log('\n🎉 ¡Perfecto! Todos los archivos están en su lugar.');
  console.log('👉 Ejecuta: npm install');
  console.log('👉 Luego: npm run dev\n');
} else {
  console.log('\n⚠️  Faltan algunos archivos.');
  console.log('👉 Revisa LISTA_ARCHIVOS_A_COPIAR.md\n');
}

// Verificar node_modules
const nodeModulesExiste = fs.existsSync('node_modules');
if (!nodeModulesExiste) {
  console.log('📦 node_modules no encontrado.');
  console.log('   Ejecuta: npm install\n');
} else {
  console.log('✅ node_modules encontrado\n');
}
