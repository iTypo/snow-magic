# Changelog

All notable changes to SnowMagic will be documented
in this file.

This project follows Semantic Versioning.

## [1.0.2] - 2026-12-11

### Changed

- Improved extension description for the TYPO3 Extension Repository.
- Updated company information to internetagentur spiersch.com.

## [1.0.1] - 2026-12-11

### Changed

- Changed the Composer package name to `itypo/snow-magic`.
- Changed the PHP namespace to `ITypo\SnowMagic`.
- Changed the site set identifier to `itypo/snow-magic`.
- Updated all package references in the documentation.

### Migration

- Replace `rs/snow-magic` with `itypo/snow-magic` in Composer
  and TYPO3 site configuration dependencies.
- The extension key `snow_magic` remains unchanged.
- All existing SnowMagic site settings remain unchanged.
- No changes to the extension functionality.

## [1.0.0] - Unreleased

### Added

- Initial release of SnowMagic for TYPO3 14.3.
- Eight handcrafted snowflake designs.
- Four natural snow particle variations.
- Four configurable snowfall styles.
- Native JavaScript and Canvas rendering.
- Customizable snowflake color, size and opacity.
- Configurable particle count, speed, wind and rotation.
- Individual size ranges for different snowflake types.
- Date and time-based scheduling.
- Optional annual recurrence.
- Configurable time zone.
- Site-specific configuration using TYPO3 Site Sets.
- Optional homepage-only animation.
- Dedicated mobile configuration.
- Reduced motion support.
- Automatic animation pause in inactive browser tabs.
- Snowflake rendering without SVG data URLs.
- English and German translations.
- Extension icon.
- Installation and configuration documentation.