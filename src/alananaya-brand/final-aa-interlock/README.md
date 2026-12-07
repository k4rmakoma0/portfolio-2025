# Alan Anaya — Brand Kit (`AA · Precision Interlock`)

Kit completo de identidad visual monocromática adaptable para **alananaya.dev**, redes sociales, CV y firma de correo.

## Archivos incluidos

### Vectoriales (`SVG`)
| Archivo | Uso recomendado |
| --- | --- |
| `aa-icon.svg` | Ícono adaptable con `currentColor` (navbar, botones, React/SwiftUI/HTML) |
| `favicon.svg` | Favicon adaptable automático (`prefers-color-scheme: dark / light`) |
| `lockup-light.svg` | Logo horizontal `AA \| Alan Anaya` para fondo claro |
| `lockup-dark.svg` | Logo horizontal `AA \| Alan Anaya` para fondo oscuro |
| `lockup-dev-light.svg` | Logo horizontal con `alananaya.dev` (CV, firma, slides claros) |
| `lockup-dev-dark.svg` | Logo horizontal con `alananaya.dev` (presentaciones oscuras) |
| `avatar-dark.svg` | Avatar cuadrado vectorial (fondo `#0A0A0B`, marca `#FAFAFA`) |
| `avatar-light.svg` | Avatar cuadrado vectorial (fondo `#FAFAFA`, marca `#0A0A0B`) |

### Alta resolución (`PNG`)
| Archivo | Dimensión | Uso recomendado |
| --- | --- | --- |
| `avatar-dark-1024.png` | `1024×1024` | GitHub, LinkedIn, X, Gravatar (oscuro) |
| `avatar-light-1024.png` | `1024×1024` | GitHub, LinkedIn, X (claro) |
| `apple-touch-icon.png` | `180×180` | Ícono de pantalla de inicio en iOS/Safari |
| `favicon-32x32.png` | `32×32` | Fallback de favicon para navegadores legacy |
| `og-image-dark.png` | `1200×630` | Tarjeta Open Graph (`og:image` / `twitter:image`) para `alananaya.dev` |

## Integración rápida en `alananaya.dev`

Copia `favicon.svg`, `favicon-32x32.png`, `apple-touch-icon.png` y `og-image-dark.png` en tu carpeta `public/` y agrega esto en tu `<head>`:

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="icon" href="/favicon-32x32.png" sizes="32x32" type="image/png" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />

<meta property="og:image" content="https://alananaya.dev/og-image-dark.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="https://alananaya.dev/og-image-dark.png" />
```

## Paleta monocromática
- **Ink / Dark Surface:** `#0A0A0B`
- **Paper / Light Surface:** `#FAFAFA`
- **Muted (Light / Dark):** `#6E6E73` / `#8E8E93`
