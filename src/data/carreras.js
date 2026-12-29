// Para agregar la web de una carrera basta con su url. Sin url, la tarjeta muestra «Pronto».
export const completo = (c) => c.nombre;

// El orden de esta lista es el orden en que salen en la web
export const CARRERAS = [
  { id: 'arquitectura', nombre: 'Arquitectura', fondo: '#132A49', acento: '#F09A23', url: 'https://arquitectura-unal.vercel.app/', texto: 'Proyecta edificios, ciudad y territorio: el croquis se vuelve proyecto en el taller.' },
  { id: 'construccion', nombre: 'Construcción', fondo: '#33363B', acento: '#B07A55', url: 'https://construccion-phi.vercel.app/', texto: 'Lleva el proyecto a la obra: materiales, procesos, costos, dirección e interventoría.' },
  { id: 'artes', nombre: 'Artes Plásticas', fondo: '#3A1426', acento: '#C8577F', url: '', texto: 'Forma Maestros y Maestras en Artes Plásticas. Su web está en camino.' },
];
