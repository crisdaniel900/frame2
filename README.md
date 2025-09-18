# Proyecto de Reproductor de Videos

Este proyecto es una aplicación web de reproductor de videos construida con React. Permite a los usuarios subir, ver y gestionar sus videos de manera interactiva.

## Estructura del Proyecto

```
paginaweb01
├── public
│   └── index.html          # Archivo HTML principal que sirve como punto de entrada para la aplicación React.
├── src
│   ├── components          # Carpeta que contiene los componentes de la aplicación.
│   │   ├── Header.jsx      # Componente que renderiza el encabezado de la aplicación.
│   │   ├── HeroSection.jsx # Componente que muestra la sección principal con una imagen de fondo.
│   │   ├── MovieRow.jsx    # Componente que muestra una fila de tarjetas de películas.
│   │   ├── UploadZone.jsx   # Componente que proporciona un área para subir videos.
│   │   ├── VideoModal.jsx   # Componente que muestra un modal para la reproducción de videos.
│   │   └── InfinityStones.jsx # Componente que renderiza piedras animadas en la parte inferior de la página.
│   ├── App.jsx             # Componente principal que combina todos los demás componentes.
│   ├── index.js            # Punto de entrada para la aplicación React.
│   ├── styles              # Carpeta que contiene los estilos CSS de la aplicación.
│   │   └── main.css        # Archivo CSS que define los estilos de la aplicación.
│   └── utils               # Carpeta que contiene funciones utilitarias.
│       └── videoUtils.js   # Archivo que contiene funciones para manejar la carga y reproducción de videos.
├── package.json            # Archivo de configuración de npm que lista las dependencias y scripts del proyecto.
└── README.md               # Este archivo contiene la documentación del proyecto.
```

## Instalación

1. Clona el repositorio en tu máquina local.
2. Navega a la carpeta del proyecto.
3. Ejecuta `npm install` para instalar las dependencias.

## Uso

1. Ejecuta `npm start` para iniciar la aplicación en modo de desarrollo.
2. Abre tu navegador y visita `http://localhost:3000` para ver la aplicación en acción.

## Contribuciones

Las contribuciones son bienvenidas. Si deseas contribuir, por favor abre un issue o envía un pull request.

## Licencia

Este proyecto está bajo la Licencia MIT.