================================================================================
  PROYECTO: AppCompInt
  Aplicación React Native + Expo con Layout Responsivo
================================================================================

DESCRIPCIÓN
-----------
Aplicación móvil con navegación por pestañas que incluye:
• Tab 1: Lista de empleados con CRUD
• Tab 2: Demostración de layout responsivo que se adapta a la orientación


REQUISITOS PREVIOS
------------------
• Node.js v18 o superior
• Expo Go instalado en tu dispositivo móvil
  (O alternativamente: Android Studio / Xcode para emuladores)


INSTALACIÓN
-----------
1. Navegar al directorio del proyecto:
   cd AppCompInt

2. Instalar dependencias:
   npm install


EJECUTAR LA APLICACIÓN
-----------------------

Opción 1: Expo Go (Recomendado)
   npm start
   
   • Escanea el código QR con Expo Go (Android) o la Cámara (iOS)
   • La app se cargará automáticamente

Opción 2: Emulador Android
   npm run android

Opción 3: Simulador iOS (solo macOS)
   npm run ios


COMANDOS ÚTILES
---------------
npm start              # Iniciar servidor de desarrollo
npm run android        # Ejecutar en Android
npm run ios            # Ejecutar en iOS
npx expo start -c      # Limpiar caché y reiniciar


SOLUCIÓN DE PROBLEMAS
---------------------
• Si la rotación no funciona, desactiva el bloqueo de orientación en tu dispositivo
• Si hay errores de módulos, ejecuta: npm install
• Para limpiar la caché: npx expo start -c

================================================================================
