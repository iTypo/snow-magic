/**
 * SnowMagic
 *
 * Copyright (C) Roland Spiersch
 * https://www.spiersch.com
 *
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

import { createSnowflakeLibrary } from './snowflakes.js?v=a7b23c319e63581a';

const defaults = {
    style: 'mixed',
    color: '#ffffff',
    shadow: 'subtle',
    minSize: 2,
    maxSize: 12,
    opacity: 90,
    count: 100,
    speed: 2,
    wind: 2,
    rotation: true,
    mobileEnabled: true,
    mobileCount: 30,
    mobileBreakpoint: 768,
    zIndex: 9999,
    respectReducedMotion: true
};

function random(min, max) {
    return Math.random() * (max - min) + min;
}

function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
}

export class Snowfall {

    constructor(options = {}) {
        this.options = {
            ...defaults,
            ...options
        };

        this.normalizeOptions();

        this.canvas = null;
        this.context = null;
        this.library = [];
        this.particles = [];

        this.width = 0;
        this.height = 0;
        this.pixelRatio = 1;

        this.animationFrame = null;
        this.lastTime = null;
        this.elapsedTime = 0;
        this.running = false;
        this.initializing = false;
        this.generation = 0;

        this.motionPreference = window.matchMedia(
            '(prefers-reduced-motion: reduce)'
        );

        this.handleResize = this.resize.bind(this);

        this.handleVisibilityChange =
            this.onVisibilityChange.bind(this);

        this.handleMotionChange =
            this.onMotionChange.bind(this);

        this.animate = this.animate.bind(this);
    }

    /**
     * Validates numeric configuration values.
     */
    normalizeOptions() {
        const limits = {
            minSize: [1, 100],
            maxSize: [1, 100],
            opacity: [0, 100],
            count: [0, 500],
            speed: [0, 10],
            wind: [0, 10],
            mobileCount: [0, 200],
            mobileBreakpoint: [320, 1600],
            zIndex: [0, 2147483647]
        };

        Object.entries(limits).forEach(([key, range]) => {
            const value = Number(this.options[key]);

            this.options[key] = Number.isFinite(value)
                ? clamp(value, range[0], range[1])
                : defaults[key];
        });

        this.options.maxSize = Math.max(
            this.options.minSize,
            this.options.maxSize
        );

        this.options.count = Math.round(
            this.options.count
        );

        this.options.mobileCount = Math.round(
            this.options.mobileCount
        );
    }

    /**
     * Determines whether the viewport is mobile-sized.
     */
    isMobile() {
        return window.innerWidth <
            this.options.mobileBreakpoint;
    }

    /**
     * Determines whether animation is currently permitted.
     */
    isAllowed() {
        if (
            this.options.respectReducedMotion &&
            this.motionPreference.matches
        ) {
            return false;
        }

        if (
            this.isMobile() &&
            !this.options.mobileEnabled
        ) {
            return false;
        }

        return true;
    }

    /**
     * Returns the required particle count.
     */
    getParticleCount() {
        if (!this.isAllowed()) {
            return 0;
        }

        return this.isMobile()
            ? this.options.mobileCount
            : this.options.count;
    }

    /**
     * Creates and initializes the canvas.
     */
    createCanvas() {
        this.canvas = document.createElement('canvas');

        this.canvas.className = 'snow-magic-canvas';

        this.canvas.setAttribute('aria-hidden', 'true');
        this.canvas.setAttribute('role', 'presentation');

        this.canvas.style.zIndex = this.options.zIndex;

        this.context = this.canvas.getContext('2d', {
            alpha: true
        });

        if (!this.context) {
            throw new Error('Canvas 2D is not available.');
        }

        document.body.appendChild(this.canvas);
    }

    /**
     * Updates the canvas dimensions.
     */
    resize() {
        if (!this.canvas) {
            return;
        }

        this.width = window.innerWidth;
        this.height = window.innerHeight;

        // Limit the pixel ratio to reduce GPU and memory usage.
        this.pixelRatio = Math.min(
            window.devicePixelRatio || 1,
            2
        );

        this.canvas.width = Math.round(
            this.width * this.pixelRatio
        );

        this.canvas.height = Math.round(
            this.height * this.pixelRatio
        );

        this.context.setTransform(
            this.pixelRatio, 0,
            0, this.pixelRatio,
            0, 0
        );

        this.particles.forEach(particle => {
            if (
                particle.x > this.width ||
                particle.y > this.height
            ) {
                particle.x = random(0, this.width);
                particle.y = random(0, this.height);
            }
        });

        this.syncParticleCount();
        this.updatePlayback();
    }

    /**
     * Adjusts the number of particles.
     */
    syncParticleCount() {
        const count = this.getParticleCount();

        while (this.particles.length < count) {
            this.particles.push(
                this.createParticle(true)
            );
        }

        if (this.particles.length > count) {
            this.particles.length = count;
        }
    }

    /**
     * Calculates the particle size depending on its style.
     *
     * Natural particles are smaller than detailed crystals.
     * All sizes remain within the configured size range.
     */
    getParticleSize(style, depth) {
        const minSize = this.options.minSize;
        const maxSize = this.options.maxSize;
        const range = maxSize - minSize;

        const sizeRanges = {
            natural: [0.0, 0.3],
            crystal: [0.3, 1.0],
            decorative: [0.5, 1.0]
        };

        const [minFactor, maxFactor] =
            sizeRanges[style] || [0.0, 1.0];

        const particleMin =
            minSize + range * minFactor;

        const particleMax =
            minSize + range * maxFactor;

        const normalizedDepth = clamp(
            (depth - 0.25) / 0.75,
            0,
            1
        );

        return particleMin +
            (particleMax - particleMin) * normalizedDepth;
    }

    /**
     * Creates an individual snowflake.
     */
    createParticle(initial = false) {
        const design = this.library[
            Math.floor(Math.random() * this.library.length)
        ];

        const depth = random(0.25, 1);

        const size = this.getParticleSize(
            design.style,
            depth
        );

        const opacity =
            (this.options.opacity / 100) *
            random(0.75, 1) *
            (0.8 + depth * 0.2);

        return {
            design,
            depth,
            size,
            opacity,

            x: random(0, this.width),

            y: initial
                ? random(0, this.height)
                : random(-100, -size),

            speed:
                random(12, 30) *
                (this.options.speed / 3) *
                (0.4 + depth),

            drift: random(-8, 8),

            swayAmplitude: random(5, 25),

            swayFrequency: random(0.3, 1.2),

            phase: random(0, Math.PI * 2),

            angle: random(0, Math.PI * 2),

            rotationSpeed: this.options.rotation
                ? random(-0.5, 0.5)
                : 0
        };
    }

    /**
     * Updates the position and rotation of a snowflake.
     */
    updateParticle(particle, deltaTime) {
        const wind = this.options.wind;

        const globalWind = Math.sin(
            this.elapsedTime * 0.25
        ) * wind * 5;

        const individualSway = Math.sin(
            this.elapsedTime *
            particle.swayFrequency +
            particle.phase
        ) * particle.swayAmplitude * (wind / 5);

        particle.x += (
            globalWind +
            individualSway +
            particle.drift * (wind / 5)
        ) * deltaTime;

        particle.y += particle.speed * deltaTime;

        particle.angle +=
            particle.rotationSpeed * deltaTime;

        // Wrap horizontally.
        if (particle.x > this.width + particle.size) {
            particle.x = -particle.size;
        }

        if (particle.x < -particle.size) {
            particle.x = this.width + particle.size;
        }

        // Recreate snowflakes above the viewport.
        if (particle.y > this.height + particle.size) {
            Object.assign(
                particle,
                this.createParticle(false)
            );
        }
    }

    /**
     * Draws a single snowflake.
     */
    drawParticle(particle) {
        const context = this.context;
        const halfSize = particle.size / 2;

        context.save();

        context.globalAlpha = particle.opacity;

        context.translate(
            particle.x,
            particle.y
        );

        if (this.options.rotation) {
            context.rotate(particle.angle);
        }

        context.drawImage(
            particle.design.image,
            -halfSize,
            -halfSize,
            particle.size,
            particle.size
        );

        context.restore();
    }

    /**
     * Main animation loop.
     */
    animate(timestamp) {
        this.animationFrame = null;

        if (!this.running) {
            return;
        }

        if (this.lastTime === null) {
            this.lastTime = timestamp;
        }

        const deltaTime = Math.min(
            (timestamp - this.lastTime) / 1000,
            0.05
        );

        this.lastTime = timestamp;
        this.elapsedTime += deltaTime;

        this.context.clearRect(
            0,
            0,
            this.width,
            this.height
        );

        this.particles.forEach(particle => {
            this.updateParticle(
                particle,
                deltaTime
            );

            this.drawParticle(particle);
        });

        this.animationFrame = requestAnimationFrame(
            this.animate
        );
    }

    /**
     * Starts or resumes animation.
     */
    resume() {
        if (
            !this.canvas ||
            this.running ||
            document.hidden ||
            !this.isAllowed() ||
            this.particles.length === 0
        ) {
            return;
        }

        this.running = true;
        this.lastTime = null;

        this.animationFrame = requestAnimationFrame(
            this.animate
        );
    }

    /**
     * Pauses animation.
     */
    pause() {
        this.running = false;

        if (this.animationFrame !== null) {
            cancelAnimationFrame(
                this.animationFrame
            );
        }

        this.animationFrame = null;
        this.lastTime = null;
    }

    /**
     * Updates animation playback.
     */
    updatePlayback() {
        if (!this.canvas) {
            return;
        }

        if (
            !this.isAllowed() ||
            this.particles.length === 0
        ) {
            this.pause();
            this.canvas.hidden = true;

            this.context.clearRect(
                0,
                0,
                this.width,
                this.height
            );

            return;
        }

        this.canvas.hidden = false;

        if (document.hidden) {
            this.pause();
        } else {
            this.resume();
        }
    }

    /**
     * Handles inactive browser tabs.
     */
    onVisibilityChange() {
        this.updatePlayback();
    }

    /**
     * Handles reduced motion preference changes.
     */
    onMotionChange() {
        this.syncParticleCount();
        this.updatePlayback();
    }

    /**
     * Initializes and starts the snowfall engine.
     */
    async start() {
        if (this.canvas || this.initializing) {
            return;
        }

        this.initializing = true;

        const generation = ++this.generation;

        try {
            const library = await createSnowflakeLibrary(
                this.options.style,
                this.options.color,
                this.options.shadow
            );

            if (generation !== this.generation) {
                return;
            }

            if (library.length === 0) {
                throw new Error('Snowflake library is empty.');
            }

            this.library = library;

            this.createCanvas();

            window.addEventListener(
                'resize',
                this.handleResize
            );

            document.addEventListener(
                'visibilitychange',
                this.handleVisibilityChange
            );

            this.motionPreference.addEventListener(
                'change',
                this.handleMotionChange
            );

            this.resize();

        } catch (error) {
            if (generation === this.generation) {
                this.destroy();

                console.error(
                    'SnowMagic: Initialization failed.',
                    error
                );
            }
        } finally {
            if (generation === this.generation) {
                this.initializing = false;
            }
        }
    }

    /**
     * Removes the animation and all event listeners.
     */
    destroy() {
        this.generation++;
        this.initializing = false;

        this.pause();

        window.removeEventListener(
            'resize',
            this.handleResize
        );

        document.removeEventListener(
            'visibilitychange',
            this.handleVisibilityChange
        );

        this.motionPreference.removeEventListener(
            'change',
            this.handleMotionChange
        );

        if (this.canvas) {
            this.canvas.remove();
        }

        this.canvas = null;
        this.context = null;

        this.particles = [];
        this.library = [];

        this.elapsedTime = 0;
    }
}
