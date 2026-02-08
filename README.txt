================================================================================
  PROYECTO: LAYOUT RESPONSIVO CON REACT NATIVE + EXPO
  Universidad: UDLA
  Curso: Desarrollo de Aplicaciones Móviles
  Fecha: Febrero 2026
================================================================================

┌──────────────────────────────────────────────────────────────────────────┐
│ 1. DESCRIPCIÓN DEL PROYECTO                                             │
└──────────────────────────────────────────────────────────────────────────┘

Aplicación móvil desarrollada con React Native y Expo que demuestra el uso
de layouts responsivos que se adaptan automáticamente a la orientación del
dispositivo (portrait/landscape).

CARACTERÍSTICAS PRINCIPALES:
✓ Navegación por pestañas (Bottom Tabs)
✓ Tab 1: Lista de empleados con CRUD (sin modificar)
✓ Tab 2: Demostración de layout responsivo adaptativo
✓ Uso de useWindowDimensions para detección reactiva
✓ Rotación automática habilitada
✓ Layouts con Flexbox y porcentajes (sin píxeles fijos)
✓ ParallaxHeader animado
✓ ScrollView horizontal con cards
✓ Componentes reutilizables


┌──────────────────────────────────────────────────────────────────────────┐
│ 2. TECNOLOGÍAS UTILIZADAS                                               │
└──────────────────────────────────────────────────────────────────────────┘

• React Native:         0.81.5    - Framework multiplataforma
• Expo:                 ~54.0.32  - Plataforma de desarrollo
• Expo Router:          ^6.0.22   - Navegación file-based
• TypeScript:           ~5.9.2    - Tipado estático
• AsyncStorage:         2.2.0     - Persistencia local
• Screen Orientation:   (latest)  - Control de orientación


┌──────────────────────────────────────────────────────────────────────────┐
│ 3. REQUISITOS PREVIOS                                                    │
└──────────────────────────────────────────────────────────────────────────┘

OBLIGATORIO:
□ Node.js v18 o superior instalado
□ npm o yarn como gestor de paquetes
□ Expo CLI instalado globalmente (opcional pero recomendado)
□ Expo Go instalado en tu dispositivo móvil (Android/iOS)

ALTERNATIVA:
□ Android Studio con emulador configurado
□ Xcode con simulador (solo macOS)


┌──────────────────────────────────────────────────────────────────────────┐
│ 4. INSTALACIÓN PASO A PASO                                              │
└──────────────────────────────────────────────────────────────────────────┘

PASO 1: Clonar o Descargar el Proyecto
----------------------------------------
Si tienes el proyecto en formato ZIP, descomprímelo.
Si está en un repositorio Git:
  git clone <url-del-repositorio>


PASO 2: Navegar al Directorio del Proyecto
-------------------------------------------
  cd AppCompInt


PASO 3: Instalar Dependencias
------------------------------
  npm install

NOTA: Este comando instala todas las dependencias listadas en package.json
      Puede tardar 2-5 minutos dependiendo de tu conexión.


PASO 4: Verificar Instalación
------------------------------
  npx expo --version

Deberías ver la versión de Expo CLI instalada.


┌──────────────────────────────────────────────────────────────────────────┐
│ 5. CÓMO EJECUTAR LA APLICACIÓN                                          │
└──────────────────────────────────────────────────────────────────────────┘

MÉTODO 1: Expo Go (Recomendado para Testing)
---------------------------------------------
1. Inicia el servidor de desarrollo:
   npm start

2. Se abrirá una terminal con un código QR

3. En tu dispositivo móvil:
   • Android: Abre Expo Go → Escanea el código QR
   • iOS: Abre la cámara → Escanea el código QR → Abre en Expo Go

4. La aplicación se cargará automáticamente en tu dispositivo


MÉTODO 2: Emulador Android (Desarrollo Local)
----------------------------------------------
1. Abre Android Studio y ejecuta un emulador AVD

2. Ejecuta el comando:
   npm run android

3. La aplicación se instalará automáticamente en el emulador


MÉTODO 3: Simulador iOS (Solo macOS)
-------------------------------------
1. Ejecuta el comando:
   npm run ios

2. Xcode abrirá el simulador automáticamente


┌──────────────────────────────────────────────────────────────────────────┐
│ 6. ESTRUCTURA DEL PROYECTO                                              │
└──────────────────────────────────────────────────────────────────────────┘

AppCompInt/
│
├── app/                          # Directorio principal de la app
│   ├── _layout.tsx              # Layout raíz
│   ├── +not-found.tsx           # Pantalla 404
│   │
│   └── (tabs)/                  # Grupo de navegación por tabs
│       ├── _layout.tsx          # Configuración de bottom tabs
│       ├── index.tsx            # Tab 1: Lista de Empleados (sin modificar)
│       └── agregar.tsx          # Tab 2: Layout Responsivo (MODIFICADO)
│
├── components/                   # Componentes reutilizables
│   ├── Card.tsx                 # Componente Card (MODIFICADO para responsive)
│   ├── Header.tsx               # Header genérico
│   ├── Forms.tsx                # Formularios
│   ├── Images.tsx               # Componente de imágenes
│   ├── ParallaxHeader.tsx       # Header con efecto parallax
│   └── ScrollViews.tsx          # ScrollView personalizado
│
├── assets/                       # Recursos estáticos
│   ├── images/                  # Imágenes
│   └── fonts/                   # Fuentes personalizadas
│
├── app.json                      # Configuración de Expo (MODIFICADO)
├── package.json                  # Dependencias del proyecto
├── tsconfig.json                 # Configuración de TypeScript
└── README.txt                    # Este archivo


┌──────────────────────────────────────────────────────────────────────────┐
│ 7. ARCHIVOS MODIFICADOS EN ESTE PROYECTO                                │
└──────────────────────────────────────────────────────────────────────────┘

FASE 0: Diagnóstico
-------------------
• Se identificó estructura existente con Expo Router
• Se verificaron componentes disponibles

FASE 1: Configuración de Bottom Tabs
-------------------------------------
📄 app/(tabs)/_layout.tsx
   ✓ Tab 1 renombrado a "Lista" con icono 'list'
   ✓ Tab 2 renombrado a "Responsive" con icono 'phone-portrait'

FASE 2: Layout Base
--------------------
📄 components/Card.tsx
   ✓ Interface actualizada: width y height aceptan number | string
   ✓ Agregadas props: backgroundColor, margin
   ✓ Removidos valores fijos del StyleSheet

📄 app/(tabs)/agregar.tsx
   ✓ Reemplazo COMPLETO del formulario de empleados
   ✓ Nuevo componente: ResponsiveLayoutScreen
   ✓ Agregados: ParallaxHeader, Cards, View informativa, Horizontal Scroll

FASE 3: Responsive + Orientación
---------------------------------
📄 app.json
   ✓ Cambiado orientation: "portrait" → "default"

📄 app/(tabs)/agregar.tsx
   ✓ Importado useWindowDimensions de react-native
   ✓ Instalado y configurado expo-screen-orientation
   ✓ Agregado useEffect para desbloquear orientación
   ✓ Implementado detector de orientación: isLandscape = width > height
   ✓ Estilos dinámicos según orientación
   ✓ Layout adaptativo con flexDirection condicional

FASE 4: Documentación
---------------------
📄 README.txt (este archivo)
   ✓ Documentación completa del proyecto
   ✓ Instrucciones de instalación y ejecución
   ✓ Guía de testing


┌──────────────────────────────────────────────────────────────────────────┐
│ 8. PRUEBAS DE FUNCIONALIDAD                                             │
└──────────────────────────────────────────────────────────────────────────┘

CHECKLIST DE TESTING:
---------------------

□ TAB 1 - Lista de Empleados (Sin modificaciones)
  □ Agregar un empleado nuevo → funciona correctamente
  □ Ver lista de empleados → se muestra correctamente
  □ Eliminar un empleado → se elimina correctamente
  □ Los datos persisten al cerrar y abrir la app

□ TAB 2 - Layout Responsivo (NUEVA FUNCIONALIDAD)
  
  □ PORTRAIT (Orientación Vertical):
    □ Texto muestra: "Orientación: VERTICAL 📱"
    □ Card1 y Card2 están lado a lado (48% ancho cada una)
    □ View informativa está DEBAJO de las cards (100% ancho)
    □ View informativa tiene fondo verde (#E8F5E9)
    □ Dice "📱 Modo Vertical"
    □ Ancho actual muestra "100%"
  
  □ LANDSCAPE (Orientación Horizontal):
    □ Rota el dispositivo físicamente
    □ Texto cambia a: "Orientación: HORIZONTAL 📱"
    □ Las dimensiones se actualizan en tiempo real
    □ Card1 y Card2 se apilan verticalmente (columna izquierda, 30% ancho)
    □ View informativa está AL LADO de las cards (60% ancho)
    □ View informativa cambia a fondo naranja (#FFF3E0)
    □ Dice "🌐 Modo Horizontal"
    □ El layout se reorganiza automáticamente
    □ Todo está en una fila horizontal (flexDirection: 'row')
  
  □ SCROLL HORIZONTAL:
    □ Se puede deslizar horizontalmente
    □ Muestra 5 cards con diferentes colores
    □ Funciona tanto en portrait como en landscape
  
  □ PARALLAX HEADER:
    □ El header tiene efecto parallax al hacer scroll
    □ La imagen de fondo se mueve a diferente velocidad
  
  □ CUADRO EXPLICATIVO:
    □ Muestra "✅ FASE 3 - Responsive Completo"
    □ Lista 5 checkmarks de features implementadas
    □ Mensaje: "🔄 Rota tu dispositivo para ver el cambio"


┌──────────────────────────────────────────────────────────────────────────┐
│ 9. CÓMO PROBAR LA ROTACIÓN                                              │
└──────────────────────────────────────────────────────────────────────────┘

EN DISPOSITIVO FÍSICO (Expo Go):
---------------------------------
1. Asegúrate de que el bloqueo de rotación esté DESACTIVADO
   • Android: Desliza desde arriba → Desactiva "Rotación automática"
   • iOS: Centro de control → Desactiva el candado de orientación

2. Abre la app en Expo Go

3. Ve al Tab "Responsive"

4. Gira físicamente el dispositivo 90 grados (horizontal)

5. Observa cómo el layout cambia automáticamente


EN EMULADOR ANDROID:
--------------------
Atajos de teclado:
  • Ctrl + Flecha Izquierda  → Rotar a landscape (izquierda)
  • Ctrl + Flecha Derecha    → Rotar a landscape (derecha)
  • Ctrl + Flecha Arriba     → Volver a portrait


EN SIMULADOR iOS (Mac):
-----------------------
  • Cmd + Flecha Izquierda   → Rotar a landscape
  • Cmd + Flecha Derecha     → Rotar a landscape (otro lado)


┌──────────────────────────────────────────────────────────────────────────┐
│ 10. CONCEPTOS TÉCNICOS IMPLEMENTADOS                                    │
└──────────────────────────────────────────────────────────────────────────┘

1. useWindowDimensions Hook (React Native)
-------------------------------------------
   • Hook reactivo que retorna las dimensiones actuales de la ventana
   • Se actualiza automáticamente cuando cambia el tamaño/orientación
   • Ventaja sobre Dimensions.get('window'): no requiere event listeners

   Uso:
   const { width, height } = useWindowDimensions();

2. Detección de Orientación
----------------------------
   • Lógica simple: isLandscape = width > height
   • Permite renderizado condicional según orientación
   • Base para layouts responsive

3. Flexbox Adaptativo
----------------------
   • flexDirection dinámico: 'row' en landscape, 'column' en portrait
   • justifyContent: 'space-between' para distribución uniforme
   • gap para espaciado entre elementos

4. Anchos Porcentuales (NO píxeles fijos)
------------------------------------------
   • width: '48%' para cards en portrait
   • width: '100%' para view informativa en portrait
   • width: '30%' y '60%' para distribución en landscape
   • Garantiza adaptabilidad a cualquier tamaño de pantalla

5. Estilos Dinámicos Inline
----------------------------
   • Combinación de estilos estáticos (StyleSheet) y dinámicos (objetos)
   • Uso de array de estilos: [styles.base, { ...dynamic }]
   • Operador ternario para estilos condicionales

   Ejemplo:
   <View style={[
     styles.adaptiveSection,
     { flexDirection: isLandscape ? 'row' : 'column' }
   ]}>

6. expo-screen-orientation
---------------------------
   • Desbloqueo programático de orientación
   • ScreenOrientation.unlockAsync() permite todas las orientaciones
   • Control fino sobre orientaciones permitidas por pantalla

7. Componentes Reutilizables
-----------------------------
   • Card.tsx acepta props dinámicas (width, height, backgroundColor)
   • ParallaxHeader con animaciones Animated
   • Separación de responsabilidades


┌──────────────────────────────────────────────────────────────────────────┐
│ 11. TROUBLESHOOTING (Solución de Problemas)                             │
└──────────────────────────────────────────────────────────────────────────┘

PROBLEMA 1: La pantalla no gira al rotar el dispositivo
--------------------------------------------------------
Soluciones:
✓ Verifica que app.json tenga: "orientation": "default"
✓ Reinicia completamente la app (presiona 'r' en terminal)
✓ En dispositivo físico, desactiva el bloqueo de rotación automática
✓ Verifica que expo-screen-orientation esté instalado


PROBLEMA 2: Error "Cannot find module 'expo-screen-orientation'"
-----------------------------------------------------------------
Solución:
  npm install expo-screen-orientation
  Luego reinicia con: npm start


PROBLEMA 3: El layout no cambia al rotar
-----------------------------------------
Soluciones:
✓ Verifica que estés en el Tab "Responsive" (Tab 2)
✓ Comprueba que useWindowDimensions esté importado correctamente
✓ Revisa la consola de Expo para errores


PROBLEMA 4: Las cards no se ven correctamente
----------------------------------------------
Soluciones:
✓ Verifica que Card.tsx tenga las modificaciones de width/height
✓ Comprueba que los estilos inline se estén aplicando
✓ Revisa que backgroundColor sea válido (#RRGGBB)


PROBLEMA 5: La app no carga en Expo Go
---------------------------------------
Soluciones:
✓ Verifica que el dispositivo y la PC estén en la misma red WiFi
✓ Reinicia el servidor: Ctrl+C y luego npm start
✓ Actualiza Expo Go a la última versión
✓ Ejecuta: npx expo start -c (limpia caché)


┌──────────────────────────────────────────────────────────────────────────┐
│ 12. CAPTURAS DE PANTALLA RECOMENDADAS (Para el Reporte)                │
└──────────────────────────────────────────────────────────────────────────┘

Para tu reporte académico, toma las siguientes capturas:

□ CAPTURA 1: Tab 1 - Lista de Empleados
  • Muestra la lista con al menos 2-3 empleados

□ CAPTURA 2: Tab 2 - Layout en PORTRAIT
  • Debe verse:
    - Título "Layout Responsivo"
    - Texto "Orientación: VERTICAL 📱"
    - Dimensiones actuales
    - Card1 y Card2 lado a lado
    - View informativa verde debajo

□ CAPTURA 3: Tab 2 - Layout en LANDSCAPE
  • Debe verse:
    - Texto "Orientación: HORIZONTAL 📱"
    - Dimensiones actualizadas
    - Layout reorganizado: cards a la izquierda, view naranja a la derecha

□ CAPTURA 4: Scroll Horizontal
  • Muestra las 5 cards de colores en el scroll horizontal

□ CAPTURA 5: Código Fuente
  • Screenshot del archivo agregar.tsx mostrando:
    - useWindowDimensions
    - isLandscape = width > height
    - Estilos dinámicos


┌──────────────────────────────────────────────────────────────────────────┐
│ 13. COMANDOS ÚTILES                                                     │
└──────────────────────────────────────────────────────────────────────────┘

# Iniciar servidor de desarrollo
npm start

# Ejecutar en Android
npm run android

# Ejecutar en iOS (solo macOS)
npm run ios

# Limpiar caché y reiniciar
npx expo start -c

# Instalar una nueva dependencia compatible con Expo
npx expo install <nombre-paquete>

# Ver logs en tiempo real
npx expo start --dev-client

# Generar build de producción
npx expo build:android
npx expo build:ios


┌──────────────────────────────────────────────────────────────────────────┐
│ 14. ENTREGA DEL PROYECTO                                                │
└──────────────────────────────────────────────────────────────────────────┘

ARCHIVOS A INCLUIR EN LA ENTREGA:
----------------------------------
□ Carpeta completa del proyecto (AppCompInt/)
□ README.txt (este archivo)
□ Capturas de pantalla en formato PNG o JPG
□ PDF con el reporte académico incluyendo:
  - Introducción al proyecto
  - Objetivos cumplidos
  - Tecnologías utilizadas
  - Explicación de useWindowDimensions
  - Explicación del layout responsive
  - Capturas de pantalla
  - Código fuente relevante (agregar.tsx, Card.tsx)
  - Conclusiones


ESTRUCTURA SUGERIDA DEL REPORTE PDF:
-------------------------------------
1. Portada
2. Índice
3. Introducción
4. Objetivos
5. Marco Teórico
   - React Native
   - Expo
   - Layouts Responsivos
   - useWindowDimensions
6. Desarrollo
   - Estructura del proyecto
   - Componentes implementados
   - Lógica del responsive
7. Código Fuente (snippets relevantes)
8. Pruebas y Resultados
   - Capturas de pantalla
   - Análisis del comportamiento
9. Conclusiones
10. Referencias


┌──────────────────────────────────────────────────────────────────────────┐
│ 15. CRÉDITOS Y REFERENCIAS                                              │
└──────────────────────────────────────────────────────────────────────────┘

Documentación Oficial:
• React Native: https://reactnative.dev/
• Expo: https://docs.expo.dev/
• Expo Router: https://docs.expo.dev/router/introduction/
• useWindowDimensions: https://reactnative.dev/docs/usewindowdimensions
• Flexbox Layout: https://reactnative.dev/docs/flexbox
• Screen Orientation: https://docs.expo.dev/versions/latest/sdk/screen-orientation/


┌──────────────────────────────────────────────────────────────────────────┐
│ 16. NOTAS FINALES                                                       │
└──────────────────────────────────────────────────────────────────────────┘

Este proyecto demuestra los conceptos fundamentales de layouts responsivos
en React Native sin usar librerías externas complejas.

IMPORTANTE PARA EVALUACIÓN:
✓ TODO el código está COMENTADO con explicaciones académicas
✓ Se usaron PORCENTAJES en lugar de píxeles fijos
✓ El responsive se basa en FLEXBOX y useWindowDimensions
✓ La Tab 1 NO fue modificada (requisito cumplido)
✓ La rotación funciona automáticamente
✓ El código es REUTILIZABLE y ESCALABLE

CONCEPTOS APRENDIDOS:
• Navegación con Expo Router (file-based routing)
• Hooks de React Native (useWindowDimensions, useEffect, useRef)
• Flexbox adaptativo según orientación
• Componentes reutilizables con props dinámicas
• Animaciones con Animated API
• Control programático de orientación
• Estilos condicionales en React Native

================================================================================
  FIN DEL DOCUMENTO - AppCompInt v1.0.0
  ¡Éxito con tu entrega académica!
================================================================================
