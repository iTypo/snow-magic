.. include:: /Includes.rst.txt

.. _configuration:
=============
Configuration
=============

SnowMagic is configured entirely through TYPO3 Site Settings.

Each site can have its own individual snowfall configuration.

No additional TypoScript configuration is required when

using the SnowMagic site set.

.. figure:: /Images/snowmagic-frontend.webp
   :alt: Mixed snowfall with subtle shadows in the Camino theme.
   :width: 100%

   Mixed snowfall with subtle shadows in the Camino theme.

General settings
================

.. confval:: snowMagic.enabled

        :type: boolean
        :default: false

        Enables or disables the snowfall animation.

.. confval:: snowMagic.homepageOnly

        :type: boolean
        :default: false

        Restricts the snowfall animation to the homepage

        of the current site.

Schedule
========

The scheduling feature allows automatic activation and

deactivation of the snowfall animation.

Scheduling is evaluated in the browser and works

independently of the TYPO3 page cache.

.. confval:: snowMagic.schedule.enabled

        :type: boolean
        :default: false

        Enables date and time-based scheduling.

.. confval:: snowMagic.schedule.start

        :type: string
        :default: empty

        Start date and time of the snowfall animation.

        Expected format: ``YYYY-MM-DD HH:MM``

        Example: ``2026-12-01 00:00``

.. confval:: snowMagic.schedule.end

        :type: string
        :default: empty

        End date and time of the snowfall animation.

        Expected format: ``YYYY-MM-DD HH:MM``

        Example: ``2027-01-06 23:59``

.. confval:: snowMagic.schedule.repeatYearly

        :type: boolean
        :default: false

        Repeats the configured scheduling period every year.

        Scheduling periods spanning two calendar years

        are supported.

.. confval:: snowMagic.schedule.timezone

        :type: string
        :default: Europe/Berlin

        Time zone used for scheduling.

        Use a valid IANA time zone identifier, for example:

        * Europe/Berlin
        * Europe/London
        * America/New_York
        * Asia/Tokyo

.. figure:: /Images/snowmagic-scheduling.webp
   :alt: Example annual schedule ending at 00:00 on January 6.
   :width: 100%

   Example annual schedule ending at 00:00 on January 6.

Appearance
==========

.. confval:: snowMagic.appearance.style

        :type: string
        :default: mixed

        Defines the visual style of the snowfall animation.

        Available styles:

        crystal

                Five handcrafted snow crystal designs.

        natural

                Four soft and natural snow particle variations.

        decorative

                Three decorative snowflake designs.

        mixed

                A combination of all available snowflake designs

                and natural snow particles.

.. confval:: snowMagic.appearance.color

        :type: color
        :default: #ffffff

        Defines the color of the snowflakes.

.. confval:: snowMagic.appearance.shadow

        :type: string
        :default: subtle

        Controls the contrast outline of snowflakes and the soft
        contrast halo of natural snow particles.

        Available values:

        none
                Disables the contrast outline and halo.

        subtle
                Adds a subtle contrast effect (default).

        strong
                Adds a stronger contrast effect for improved visibility.

        The contrast color is selected automatically based on the
        configured snowflake color. Light snowflakes receive a dark
        outline, while dark snowflakes receive a light outline.

        The effect is rendered into reusable Canvas graphics during
        initialization, without additional shadow rendering per frame.

.. confval:: snowMagic.appearance.minSize

        :type: integer
        :default: 2

        Minimum configured snowflake size in pixels.

        Supported range: 1 to 100.

.. confval:: snowMagic.appearance.maxSize

        :type: integer
        :default: 12

        Maximum configured snowflake size in pixels.

        Supported range: 1 to 100.

        Natural snow particles are intentionally smaller

        than detailed snow crystals.

        The configured size range is automatically adjusted

        according to the selected snowflake design.

.. confval:: snowMagic.appearance.opacity

        :type: integer
        :default: 90

        Maximum opacity of the snowflakes in percent.

        Supported range: 0 to 100.

        Individual snowflakes use varying opacity levels

        to create a natural depth effect.

.. figure:: /Images/snowmagic-site-settings.webp
   :alt: Example appearance settings with strong shadows.
   :width: 100%

   Example appearance settings with strong shadows.

.. figure:: /Images/snowmagic-strong-shadow.webp
   :alt: Mixed snowfall with strong shadows.
   :width: 100%

   Mixed snowfall with strong shadows.

Animation
=========

.. confval:: snowMagic.animation.count

        :type: integer
        :default: 100

        Number of snowflakes displayed on desktop devices.

        Supported range: 0 to 500.

.. confval:: snowMagic.animation.speed

        :type: integer
        :default: 2

        Controls the falling speed of the snowflakes.

        Supported range: 0 to 10.

.. confval:: snowMagic.animation.wind

        :type: integer
        :default: 2

        Controls the horizontal movement of the snowflakes.

        Supported range: 0 to 10.

        A value of 0 disables wind movement.

.. confval:: snowMagic.animation.rotation

        :type: boolean
        :default: true

        Enables individual snowflake rotation.

Mobile devices
==============

SnowMagic provides dedicated settings for smaller screens.

A viewport width below 768 pixels is considered mobile.

.. confval:: snowMagic.mobile.enabled

        :type: boolean
        :default: true

        Enables the snowfall animation on mobile devices.

.. confval:: snowMagic.mobile.count

        :type: integer
        :default: 30

        Number of snowflakes displayed on mobile devices.

        Supported range: 0 to 200.

        Reducing the number of snowflakes can improve

        performance on less powerful devices.

.. figure:: /Images/snowmagic-mobile.webp
   :alt: Snowfall on a mobile viewport.
   :width: 360px

   Snowfall on a mobile viewport.

Advanced settings
=================

.. confval:: snowMagic.advanced.zIndex

        :type: integer
        :default: 9999

        Defines the CSS stacking order of the snowfall canvas.

        Adjust this value if the animation should appear

        below specific website elements.

.. confval:: snowMagic.advanced.respectReducedMotion

        :type: boolean
        :default: true

        Respects the user's reduced motion preference.

        If enabled, SnowMagic automatically disables the

        animation when the operating system or browser

        requests reduced motion.

        It is recommended to keep this setting enabled.

Performance
===========

SnowMagic uses several techniques to reduce its impact

on website performance:

* Native HTML5 Canvas rendering
* Reusable snowflake graphics with pre-rendered contrast effects
* RequestAnimationFrame-based animation
* Automatic pause in inactive browser tabs
* Configurable mobile particle count
* Limited device pixel ratio
* No external JavaScript libraries
* No external image requests

Content Security Policy
=======================

Snowflake graphics are generated using native Canvas

and Path2D functionality.

SnowMagic does not require SVG data URLs, external

image services or third-party JavaScript libraries.

The extension's local JavaScript and CSS assets must

be permitted by the website's Content Security Policy.

TYPO3 page caching
==================

The scheduling logic is executed in the browser.

The snowfall animation can therefore start and stop

within the configured scheduling period without

requiring TYPO3 page cache invalidation.

No scheduler tasks or cron jobs are required.
