.. include:: /Includes.rst.txt

.. _examples:

========
Examples
========

The following examples demonstrate different ways to
configure SnowMagic for TYPO3 websites.

All settings can be configured through the TYPO3 backend
or directly in the site's ``settings.yaml`` file.

Subtle snowfall
===============

A discreet snowfall animation suitable for corporate
websites and professional business websites.

Small snowflakes and slow movement create an elegant
winter atmosphere without distracting visitors.

.. code-block:: yaml

	snowMagic:
	  enabled: true
	  homepageOnly: false
	  appearance:
		style: mixed
		color: '#ffffff'
		minSize: 2
		maxSize: 10
		opacity: 75
	  animation:
		count: 60
		speed: 2
		wind: 1
		rotation: true
	  mobile:
		enabled: true
		count: 20

Christmas snowfall
==================

A festive snowfall animation with decorative snowflakes.

Suitable for Christmas campaigns, seasonal landing pages
and festive website designs.

.. code-block:: yaml

	snowMagic:
	  enabled: true
	  appearance:
		style: decorative
		color: '#ffffff'
		minSize: 4
		maxSize: 18
		opacity: 90
	  animation:
		count: 120
		speed: 3
		wind: 2
		rotation: true
	  mobile:
		enabled: true
		count: 40

Natural snowfall
================

A realistic snowfall effect using soft snow particles
instead of decorative snow crystals.

.. code-block:: yaml

	snowMagic:
	  enabled: true
	  appearance:
		style: natural
		color: '#ffffff'
		minSize: 2
		maxSize: 12
		opacity: 85
	  animation:
		count: 150
		speed: 3
		wind: 2
		rotation: false
	  mobile:
		enabled: true
		count: 40

Annual Christmas scheduling
===========================

Automatically activates the snowfall animation every year
from December 1 until January 6.

The animation starts and stops automatically without
requiring scheduler tasks or manual cache clearing.

.. code-block:: yaml

	snowMagic:
	  enabled: true
	  schedule:
		enabled: true
		start: '2026-12-01 00:00'
		end: '2027-01-06 23:59'
		repeatYearly: true
		timezone: Europe/Berlin

Temporary winter campaign
=========================

Enables snowfall for a specific period without
annual recurrence.

.. code-block:: yaml

	snowMagic:
	  enabled: true
	  schedule:
		enabled: true
		start: '2026-12-15 00:00'
		end: '2026-12-31 23:59'
		repeatYearly: false
		timezone: Europe/Berlin

Homepage-only snowfall
======================

Restricts the animation to the homepage of the current
TYPO3 site.

This configuration is useful when seasonal effects
should not appear on content pages.

.. code-block:: yaml

	snowMagic:
	  enabled: true
	  homepageOnly: true

Desktop-only snowfall
=====================

Disables the animation on mobile devices while keeping
the full snowfall effect on desktop devices.

.. code-block:: yaml

	snowMagic:
	  enabled: true
	  mobile:
		enabled: false

Snowfall on light backgrounds
=============================

On websites with predominantly white backgrounds,
a subtle blue-gray snowflake color can improve visibility.

.. code-block:: yaml

	snowMagic:
	  enabled: true
	  appearance:
		style: mixed
		color: '#a8c4dc'
		minSize: 2
		maxSize: 12
		opacity: 80
	  animation:
		count: 80
		speed: 2
		wind: 1

Performance-oriented configuration
==================================

A lightweight configuration for websites where
performance is particularly important.

.. code-block:: yaml

	snowMagic:
	  enabled: true
	  appearance:
		style: mixed
		minSize: 2
		maxSize: 10
		opacity: 80
	  animation:
		count: 40
		speed: 2
		wind: 1
		rotation: false
	  mobile:
		enabled: true
		count: 10
	  advanced:
		respectReducedMotion: true

Disabling SnowMagic
===================

The animation can be disabled at any time without
uninstalling the extension or removing the site set.

.. code-block:: yaml

	snowMagic:
	  enabled: false