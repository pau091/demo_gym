# STRONGEST · Demo de gimnasio

Landing page conceptual de un gimnasio de alto rendimiento. Es una demo del portafolio de **Make It Real**.

Stack: React 19 + Vite + TypeScript, CSS Modules, GSAP + ScrollTrigger y Lucide.

## Ver la página

`index.html` (en esta carpeta) es la página ya compilada. Se puede abrir de cualquiera de estas formas:
- con doble clic;
- con Live Server;
- publicándola en GitHub Pages.

No hace falta instalar nada para verla.

## Editarla

El código fuente está en `src/`. Para editarlo y regenerar la página:

```bash
npm install
npm run dev        # servidor de desarrollo con recarga → http://localhost:5173
npm run build      # vuelve a generar index.html y static/ en esta carpeta
```

Después de cambiar algo en `src/`, ejecuta `npm run build` para que `index.html` refleje los cambios.

## Estructura

```
index.html    página compilada (generada por npm run build; no editar a mano)
static/       JS, imágenes y recursos compilados
src/
  index.html    plantilla HTML de origen
  animations/   gsap.ts (registro y media queries), reveal.ts, electric.ts, scroll.ts
  assets/
    logos/        logos transparentes (webp/png), emblema ST GYM con su máscara y borde para la intro, favicon
    athletes/     hero, filosofía y cierre
    training/     paneles de disciplinas
    facilities/   galería de instalaciones (versión grande + -sm)
    textures/     ruido, acero cepillado y rejilla técnica (SVG)
    icons/        redes sociales (SVG)
  components/   Button, Logo, Lightning, Particles, Counter, SectionTag, JoinModal, Toast
  context/      DemoActions (abre el modal de inscripción y los avisos)
  data/         navegación, disciplinas, instalaciones, planes, estadísticas y contacto
  hooks/        useGsap, useReducedMotion, useMediaQuery, useScrollLock, useFocusTrap, useActiveSection
  sections/     Intro, Navbar, Hero, Philosophy, PowerBand, Disciplines, Facilities, Memberships, Finale, Footer
  styles/       tokens.css (paleta, tipografías, espacios) y base.css
```

Para editar los contenidos (planes, precios, horarios, contacto, textos de disciplinas o instalaciones) cambia los archivos de `src/data/`.

## Recursos provisionales que se deben sustituir

Las fotos son imágenes de Unsplash (licencia Unsplash). Se descargaron y se les aplicó un mismo tratamiento de color en tonos acero.
Si se reemplazan, conviene mantener el mismo nombre y un tamaño similar:

| Archivo | Uso | Foto original (unsplash.com/photos/…) |
|---|---|---|
| `athletes/hero-athlete(.webp, -sm)` | Hero | photo-1605296867304-46d5465a13f1 |
| `athletes/philosophy-athlete.webp` | Filosofía | photo-1550345332-09e3ac987658 |
| `athletes/finale-athlete-back(.webp, -sm)` | Cierre | photo-1526506118085-60ce8714f8c5 |
| `training/musculacion.webp` | Disciplina 01 | photo-1581009146145-b5ef050c2e1e |
| `training/funcional.webp` | Disciplina 02 | photo-1599058917212-d750089bc07e |
| `training/cardio.webp` | Disciplina 03 | photo-1552674605-db6ffd4facb5 |
| `training/boxeo.webp` | Disciplina 04 | photo-1591117207239-788bf8de6c3b |
| `facilities/zona-musculacion` | Instalación 01 | photo-1623874514711-0f321325f318 |
| `facilities/zona-cardio` | Instalación 02 | photo-1571902943202-507ec2618e8f |
| `facilities/zona-funcional` | Instalación 03 | photo-1590487988256-9ed24133863e |
| `facilities/equipamiento` | Instalación 04 | photo-1544033527-b192daee1f5b |

Los logos son versiones transparentes de los originales entregados:
- `strongest-wordmark` se separó del fondo negro.
- `st-gym-emblem` es el emblema ST GYM (letras y mancuerna) recortado del logo ilustrado; se usa en la barra, la intro y el favicon.
- `athletes/st-gym-athlete` es el atleta del mismo logo ilustrado; aparece en el cierre.

Si existen los archivos vectoriales o PNG transparentes oficiales, reemplaza esos dos archivos.
Si el emblema cambia, también hay que regenerar `st-gym-emblem-mask.png` y `st-gym-emblem-edge.png` (PNG con canal alfa). La intro los usa para el reflejo y el destello eléctrico.

Los datos de contacto, los horarios y los precios son ficticios.

## Accesibilidad y rendimiento

- **Reduced motion.** Con `prefers-reduced-motion` no se reproduce la intro ni el parallax. Tampoco se fija la galería: pasa a ser un carrusel nativo. Las partículas y los relámpagos se desactivan.
- **Intro.** Se muestra una vez por sesión (`sessionStorage`). Se puede saltar con un clic o con cualquier tecla.
- **Navegación con teclado.** Tiene enlace para saltar al contenido, foco visible, y el foco queda atrapado dentro del menú móvil y del modal; los dos se cierran con Escape.
- **Imágenes.** Están en WebP, con `srcset` y carga diferida. La galería se precarga justo antes de llegar a ella.
