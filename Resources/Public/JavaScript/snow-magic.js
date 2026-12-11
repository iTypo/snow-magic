/**
 * SnowMagic
 *
 * Copyright (C) Roland Spiersch
 * https://www.spiersch.com
 *
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

import { Snowfall } from './snowfall.js?v=a104338589f9b988';
import { isScheduleActive } from './schedule.js?v=0a36f0d96a54055e';

class SnowMagic {

    constructor(config) {
        this.config = config;

        this.engine = new Snowfall(
            config.animation || {}
        );

        this.active = false;
        this.timer = null;

        this.handleVisibilityChange =
            this.onVisibilityChange.bind(this);

        this.handlePageShow =
            this.evaluate.bind(this);
    }

    /**
     * Checks whether snowfall should be active.
     */
    isActive() {
        if (!this.config.enabled) {
            return false;
        }

        return isScheduleActive(
            this.config.schedule
        );
    }

    /**
     * Starts or stops the animation as required.
     */
    evaluate() {
        const shouldBeActive = this.isActive();

        if (shouldBeActive === this.active) {
            return;
        }

        this.active = shouldBeActive;

        if (shouldBeActive) {
            this.engine.start();
        } else {
            this.engine.destroy();
        }
    }

    /**
     * Rechecks the schedule when returning to the tab.
     */
    onVisibilityChange() {
        if (!document.hidden) {
            this.evaluate();
        }
    }

    /**
     * Initializes SnowMagic.
     */
    init() {
        if (!this.config.enabled) {
            return;
        }

        this.evaluate();

        if (this.config.schedule?.enabled) {
            this.timer = window.setInterval(
                () => this.evaluate(),
                1000
            );

            document.addEventListener(
                'visibilitychange',
                this.handleVisibilityChange
            );

            window.addEventListener(
                'pageshow',
                this.handlePageShow
            );
        }
    }

    /**
     * Removes SnowMagic completely.
     */
    destroy() {
        if (this.timer !== null) {
            window.clearInterval(this.timer);
            this.timer = null;
        }

        document.removeEventListener(
            'visibilitychange',
            this.handleVisibilityChange
        );

        window.removeEventListener(
            'pageshow',
            this.handlePageShow
        );

        this.engine.destroy();
        this.active = false;
    }
}

/**
 * Reads the TYPO3 configuration and initializes SnowMagic.
 */
function initialize() {
    const element = document.getElementById(
        'snow-magic-config'
    );

    if (!element) {
        return;
    }

    try {
        const config = JSON.parse(
            element.textContent
        );

        if (!config.enabled) {
            return;
        }

        const snowMagic = new SnowMagic(config);

        snowMagic.init();

    } catch (error) {
        console.error(
            'SnowMagic: Invalid configuration.',
            error
        );
    }
}

if (document.readyState === 'loading') {
    document.addEventListener(
        'DOMContentLoaded',
        initialize,
        { once: true }
    );
} else {
    initialize();
}
