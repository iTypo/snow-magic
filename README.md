![SnowMagic winter banner](Documentation/Images/snowmagic-banner.webp)

# SnowMagic for TYPO3

Elegant and customizable snowfall animations for TYPO3 websites.

![SnowMagic](Resources/Public/Icons/Extension.svg)

![TYPO3](https://img.shields.io/badge/TYPO3-14.3-orange)

![License](https://img.shields.io/badge/license-GPL--2.0--or--later-blue)

![Dependencies](https://img.shields.io/badge/external%20dependencies-none-brightgreen)

## About

SnowMagic brings beautiful winter animations to TYPO3 websites. It combines handcrafted snowflake designs with natural snow particles to create an elegant and customizable snowfall effect.

Built with native JavaScript and HTML5 Canvas, SnowMagic requires no external JavaScript libraries, build tools or third-party services.

## Frontend preview

![Snowfall with subtle shadows in the Camino theme](Documentation/Images/snowmagic-frontend.webp)

*Mixed snowfall with subtle shadows.*

## Features

- Eight handcrafted snowflake designs
- Four natural snow particle variations
- Four selectable snowfall styles
  - Crystal
  - Natural
  - Decorative
  - Mixed
- Customizable snowflake color, size and opacity
- Three selectable snowflake shadow levels with automatic contrast color
- Enhanced visibility on light and dark backgrounds
- Configurable particle count, falling speed, wind and rotation
- Date and time-based scheduling
- Optional annual recurrence
- Configurable time zone
- Site-specific configuration
- Optional homepage-only animation
- Dedicated mobile settings
- Support for reduced motion preferences
- Automatic animation pause in inactive browser tabs
- Native Canvas rendering without SVG data URLs
- Compatible with TYPO3 page caching
- No cookies or external requests
- No jQuery, Node.js or npm required
- English and German backend translations

## Requirements

- TYPO3 CMS 14.3
- A modern web browser with HTML5 Canvas and JavaScript support

## Installation

### Composer

```bash

composer require itypo/snow-magic

```

### TYPO3 Extension Repository

Install the extension `snow_magic` using the TYPO3 Extension Manager.

## Configuration

1. Open the TYPO3 backend.
2. Navigate to **Site Management → Sites**.
3. Edit your site configuration.
4. Add the **SnowMagic** site set.
5. Open the site settings.
6. Enable SnowMagic and customize the animation.

No additional content elements, plugins or scheduler tasks are required.

![SnowMagic appearance settings](Documentation/Images/snowmagic-site-settings.webp)

*Example appearance settings, not the defaults.*

## Default configuration

| Setting | Default |
|---|---|
| Enabled | No |
| Homepage only | No |
| Scheduling enabled | No |
| Start date and time | Empty |
| End date and time | Empty |
| Annual recurrence | No |
| Time zone | Europe/Berlin |
| Snowfall style | Mixed |
| Snowflake color | #ffffff |
| Snowflake shadow | Subtle |
| Minimum size | 2 px |
| Maximum size | 12 px |
| Opacity | 90% |
| Particle count | 100 |
| Falling speed | 2 |
| Wind strength | 2 |
| Rotation | Enabled |
| Mobile animation | Enabled |
| Mobile particle count | 30 |
| Z-index | 9999 |
| Respect reduced motion | Yes |

## Snowflake shadows

Choose between `none`, `subtle` (default) and `strong` in the Appearance settings. Light snowflakes receive a dark contrast outline, while dark snowflakes receive a light outline. Natural snow particles use a soft contrast halo.

![Snowfall with strong shadows](Documentation/Images/snowmagic-strong-shadow.webp)

*Strong shadows improve contrast on light backgrounds.*

## Scheduling

SnowMagic can automatically activate and deactivate snowfall within a configurable date and time range.

For example:

- Start: December 1, 2026, 00:00
- End: January 6, 2027, 23:59
- Annual recurrence: Enabled
- Time zone: Europe/Berlin

The animation will automatically return during the same period every year.

Scheduling is evaluated in the browser and does not require TYPO3 scheduler tasks or scheduled cache clearing.

![Annual scheduling settings](Documentation/Images/snowmagic-scheduling.webp)

*Example annual schedule ending at 00:00 on January 6.*

## Mobile preview

<img src="Documentation/Images/snowmagic-mobile.webp" alt="SnowMagic on a mobile viewport" width="360">

## Performance

SnowMagic is designed to minimize its impact on website performance.

Snowflake graphics, including their contrast outlines and halos, are generated once during initialization and reused throughout the animation. No additional shadow rendering is required per animation frame. The animation uses `requestAnimationFrame()` and automatically pauses when the browser tab becomes inactive.

Mobile devices can use a reduced particle count or disable the animation entirely.

## Accessibility

SnowMagic respects the user's reduced motion preference by default.

The animation is decorative, hidden from assistive technologies and does not interfere with links, buttons, forms or other interactive website elements.

## Privacy

SnowMagic does not use cookies, tracking technologies, external services or third-party resources.

## Documentation

Additional documentation is available in the `Documentation` directory.

## Contributing

Bug reports, feature suggestions and pull requests are welcome.

## Support

- [GitHub Repository](https://github.com/iTypo/snow-magic)
- [Report an Issue](https://github.com/iTypo/snow-magic/issues)
- [Releases](https://github.com/iTypo/snow-magic/releases)
- [TYPO3 Extension Repository](https://extensions.typo3.org/extension/snow_magic)
- [Packagist](https://packagist.org/packages/itypo/snow-magic)

## License

SnowMagic is free and open-source software licensed under the GNU General Public License, version 2 or any later version (GPL-2.0-or-later).

## Author

**Roland Spiersch**

TYPO3 Development · Web Design · TYPO3 Services

https://www.spiersch.com

---

Made for the TYPO3 community.
