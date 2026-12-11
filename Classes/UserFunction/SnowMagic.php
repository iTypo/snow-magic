<?php

declare(strict_types=1);

namespace ITypo\SnowMagic\UserFunction;

/*
 * SnowMagic
 *
 * Copyright (C) Roland Spiersch
 * https://www.spiersch.com
 *
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

use TYPO3\CMS\Core\Page\AssetCollector;
use TYPO3\CMS\Core\Site\Entity\Site;
use TYPO3\CMS\Frontend\ContentObject\ContentObjectRenderer;
use TYPO3\CMS\Core\Attribute\AsAllowedCallable;

final class SnowMagic
{
    private ContentObjectRenderer $cObj;

    public function __construct(
        private readonly AssetCollector $assetCollector,
    ) {}

    public function setContentObjectRenderer(
        ContentObjectRenderer $cObj
    ): void {
        $this->cObj = $cObj;
    }

    #[AsAllowedCallable]
    public function render(
        string $content,
        array $configuration
    ): string {
        $request = $this->cObj->getRequest();
        $site = $request->getAttribute('site');

        if (!$site instanceof Site) {
            return '';
        }

        $settings = $site->getSettings();

        if (!(bool)$settings->get('snowMagic.enabled', false)) {
            return '';
        }

        $homepageOnly = (bool)$settings->get(
            'snowMagic.homepageOnly',
            false
        );

        if ($homepageOnly) {
            $routing = $request->getAttribute('routing');

            if (
                $routing === null ||
                $routing->getPageId() !== $site->getRootPageId()
            ) {
                return '';
            }
        }

        $config = [
            'enabled' => true,

            'schedule' => [
                'enabled' => (bool)$settings->get(
                    'snowMagic.schedule.enabled',
                    false
                ),
                'start' => (string)$settings->get(
                    'snowMagic.schedule.start',
                    ''
                ),
                'end' => (string)$settings->get(
                    'snowMagic.schedule.end',
                    ''
                ),
                'repeatYearly' => (bool)$settings->get(
                    'snowMagic.schedule.repeatYearly',
                    false
                ),
                'timezone' => (string)$settings->get(
                    'snowMagic.schedule.timezone',
                    'Europe/Berlin'
                ),
            ],

            'animation' => [
                'style' => (string)$settings->get(
                    'snowMagic.appearance.style',
                    'mixed'
                ),
                'color' => (string)$settings->get(
                    'snowMagic.appearance.color',
                    '#ffffff'
                ),
                'shadow' => (string)$settings->get(
                    'snowMagic.appearance.shadow',
                    'subtle'
                ),
                'minSize' => (int)$settings->get(
                    'snowMagic.appearance.minSize',
                    2
                ),
                'maxSize' => (int)$settings->get(
                    'snowMagic.appearance.maxSize',
                    12
                ),
                'opacity' => (int)$settings->get(
                    'snowMagic.appearance.opacity',
                    90
                ),
                'count' => (int)$settings->get(
                    'snowMagic.animation.count',
                    100
                ),
                'speed' => (int)$settings->get(
                    'snowMagic.animation.speed',
                    2
                ),
                'wind' => (int)$settings->get(
                    'snowMagic.animation.wind',
                    2
                ),
                'rotation' => (bool)$settings->get(
                    'snowMagic.animation.rotation',
                    true
                ),
                'mobileEnabled' => (bool)$settings->get(
                    'snowMagic.mobile.enabled',
                    true
                ),
                'mobileCount' => (int)$settings->get(
                    'snowMagic.mobile.count',
                    30
                ),
                'mobileBreakpoint' => 768,
                'zIndex' => (int)$settings->get(
                    'snowMagic.advanced.zIndex',
                    9999
                ),
                'respectReducedMotion' => (bool)$settings->get(
                    'snowMagic.advanced.respectReducedMotion',
                    true
                ),
            ],
        ];

        $json = json_encode(
            $config,
            JSON_THROW_ON_ERROR |
            JSON_HEX_TAG |
            JSON_HEX_AMP |
            JSON_HEX_APOS |
            JSON_HEX_QUOT |
            JSON_UNESCAPED_SLASHES
        );

        $this->assetCollector->addStyleSheet(
            'snow-magic-css',
            'EXT:snow_magic/Resources/Public/Css/snow-magic.css'
        );

        $this->assetCollector->addJavaScript(
            'snow-magic-js',
            'EXT:snow_magic/Resources/Public/JavaScript/snow-magic.js',
            [
                'type' => 'module',
            ]
        );

        return sprintf(
            '<script type="application/json" id="snow-magic-config">%s</script>',
            $json
        );
    }
}
