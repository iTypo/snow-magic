.. include:: /Includes.rst.txt

.. _installation:

============
Installation
============

Requirements
============

* TYPO3 CMS 14.3
* A modern browser supporting JavaScript and HTML5 Canvas

Composer installation
=====================

Install SnowMagic using Composer:

.. code-block:: bash

	composer require itypo/snow-magic

TYPO3 Extension Repository
==========================

Install the extension with the extension key
``snow_magic`` using the TYPO3 Extension Manager.

Site configuration
==================

After installing SnowMagic:

#. Open the TYPO3 backend.
#. Navigate to Site Management and Sites.
#. Edit the desired site configuration.
#. Add the SnowMagic site set.
#. Save the site configuration.
#. Open the site settings.
#. Enable SnowMagic.

The animation is disabled by default.

No additional content elements, plugins, database records
or scheduler tasks are required.

Updates
=======

Update SnowMagic using Composer or the TYPO3 Extension Manager,
depending on the installation method.

Clear the TYPO3 caches after updating the extension.