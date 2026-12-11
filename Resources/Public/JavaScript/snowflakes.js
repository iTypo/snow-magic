/**
 * SnowMagic
 *
 * Copyright (C) Roland Spiersch
 * https://www.spiersch.com
 *
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

const designs = [
    {
        name: 'classic',
        style: 'crystal',
        strokeWidth: 2,
        path: `
            M0 0 V-40
            M0 -30 L-10 -20
            M0 -30 L10 -20
            M0 -18 L-7 -11
            M0 -18 L7 -11
        `
    },
    {
        name: 'dendrite',
        style: 'crystal',
        strokeWidth: 1.8,
        path: `
            M0 0 V-43
            M0 -34 L-14 -20
            M0 -34 L14 -20
            M0 -21 L-12 -9
            M0 -21 L12 -9
            M-7 -27 L-7 -18
            M7 -27 L7 -18
            M-10 -24 L-17 -24
            M10 -24 L17 -24
        `
    },
    {
        name: 'stellar',
        style: 'crystal',
        strokeWidth: 1.8,
        path: `
            M0 0 L-8 -24 L0 -43 L8 -24 Z
            M0 -8 V-43
            M-8 -24 H8
        `
    },
    {
        name: 'fern',
        style: 'crystal',
        strokeWidth: 1.6,
        path: `
            M0 0 V-44
            M0 -36 L-8 -30
            M0 -36 L8 -30
            M0 -28 L-13 -19
            M0 -28 L13 -19
            M0 -19 L-15 -9
            M0 -19 L15 -9
            M0 -10 L-8 -4
            M0 -10 L8 -4
        `
    },
    {
        name: 'needle',
        style: 'crystal',
        strokeWidth: 1.4,
        path: `
            M0 0 V-44
            M0 -12 L-5 -37
            M0 -12 L5 -37
            M0 -5 L-10 -28
            M0 -5 L10 -28
        `
    },
    {
        name: 'hexagonal',
        style: 'decorative',
        strokeWidth: 1.8,
        path: `
            M0 0 V-40
            M0 -40 L34.64 -20
            M0 -24 L20.78 -12
            M0 -12 L10.39 -6
        `
    },
    {
        name: 'ornamental',
        style: 'decorative',
        strokeWidth: 1.8,
        path: `
            M0 0 V-43
            M0 -43 L-7 -33 L0 -24 L7 -33 Z
            M0 -23 L-14 -15 L-7 -9
            L0 -15 L7 -9 L14 -15 Z
        `
    },
    {
        name: 'ice-crystal',
        style: 'decorative',
        strokeWidth: 1.8,
        path: `
            M0 0 V-44
            M0 -44 L-6 -35 L0 -29 L6 -35 Z
            M0 -25 L-13 -31
            M0 -25 L13 -31
            M0 -16 L-10 -22
            M0 -16 L10 -22
            M0 -8 L-7 -14
            M0 -8 L7 -14
        `
    }
];

function getShadowSettings(shadow, color) {
    const red = parseInt(color.substring(1, 3), 16);
    const green = parseInt(color.substring(3, 5), 16);
    const blue = parseInt(color.substring(5, 7), 16);
    const luminance = red * 0.299 + green * 0.587 + blue * 0.114;
    const rgb = luminance > 128 ? '25, 40, 60' : '255, 255, 255';
    const presets = {
        none: { width: 0, opacity: 0 },
        subtle: { width: 2.5, opacity: 0.45 },
        strong: { width: 4.5, opacity: 0.75 }
    };
    return { rgb, ...(presets[shadow] || presets.subtle) };
}

/**
 * Creates a reusable canvas containing a snowflake.
 *
 * Uses native Path2D rendering instead of SVG data URLs
 * to avoid additional Content Security Policy requirements.
 */
function createCrystal(design, color, shadow) {
    const canvas = document.createElement('canvas');

    canvas.width = 128;
    canvas.height = 128;

    const context = canvas.getContext('2d');

    if (!context) {
        throw new Error('Canvas 2D is not available.');
    }

    const scale = 128 / 100;
    const path = new Path2D(design.path);

    context.translate(64, 64);
    context.scale(scale, scale);

    const contrast = getShadowSettings(shadow, color);
    const strokeWidth = design.strokeWidth * 1.65;
    context.lineCap = 'round';
    context.lineJoin = 'round';

    const drawArms = () => {
        for (let index = 0; index < 6; index++) {
            context.save();
            context.rotate(index * Math.PI / 3);
            context.stroke(path);
            context.restore();
        }
    };

    if (contrast.width > 0) {
        context.strokeStyle = `rgba(${contrast.rgb}, ${contrast.opacity})`;
        context.lineWidth = strokeWidth + contrast.width;
        drawArms();
    }

    context.strokeStyle = color;
    context.lineWidth = strokeWidth;
    drawArms();

    return canvas;
}

/**
 * Creates a soft, natural snow particle.
 */
function createNaturalParticle(color, softness = 0.6, shadow = 'subtle') {
    const canvas = document.createElement('canvas');

    canvas.width = 64;
    canvas.height = 64;

    const context = canvas.getContext('2d');

    if (!context) {
        throw new Error('Canvas 2D is not available.');
    }

    const red = parseInt(color.substring(1, 3), 16);
    const green = parseInt(color.substring(3, 5), 16);
    const blue = parseInt(color.substring(5, 7), 16);

    const contrast = getShadowSettings(shadow, color);
    if (contrast.width > 0) {
        const shadowGradient = context.createRadialGradient(32, 32, 0, 32, 32, 31);
        shadowGradient.addColorStop(0, `rgba(${contrast.rgb}, ${contrast.opacity})`);
        shadowGradient.addColorStop(0.65, `rgba(${contrast.rgb}, ${contrast.opacity})`);
        shadowGradient.addColorStop(1, `rgba(${contrast.rgb}, 0)`);
        context.fillStyle = shadowGradient;
        context.beginPath();
        context.arc(32, 32, 31, 0, Math.PI * 2);
        context.fill();
    }

    const gradient = context.createRadialGradient(
        32, 32, 0,
        32, 32, 27
    );

    gradient.addColorStop(
        0,
        `rgba(${red}, ${green}, ${blue}, 1)`
    );

    gradient.addColorStop(
        0.25 + softness * 0.25,
        `rgba(${red}, ${green}, ${blue}, 0.95)`
    );

    gradient.addColorStop(
        0.75,
        `rgba(${red}, ${green}, ${blue}, 0.5)`
    );

    gradient.addColorStop(
        1,
        `rgba(${red}, ${green}, ${blue}, 0)`
    );

    context.fillStyle = gradient;

    context.beginPath();
    context.arc(32, 32, 27, 0, Math.PI * 2);
    context.fill();

    return canvas;
}

/**
 * Creates the snowflake library for the selected style.
 */
export async function createSnowflakeLibrary(
    style = 'mixed',
    color = '#ffffff',
    shadow = 'subtle'
) {
    // Restrict colors to valid hexadecimal values.
    if (!/^#[0-9a-f]{6}$/i.test(color)) {
        color = '#ffffff';
    }

    const validStyles = [
        'crystal',
        'natural',
        'decorative',
        'mixed'
    ];

    if (!validStyles.includes(style)) {
        style = 'mixed';
    }

    if (!['none', 'subtle', 'strong'].includes(shadow)) {
        shadow = 'subtle';
    }

    const library = [];

    if (style !== 'natural') {
        const selectedDesigns = designs.filter(design =>
            style === 'mixed' || design.style === style
        );

        selectedDesigns.forEach(design => {
            library.push({
                name: design.name,
                style: design.style,
                image: createCrystal(design, color, shadow)
            });
        });
    }

    if (style === 'natural' || style === 'mixed') {
        [0.2, 0.4, 0.6, 0.8].forEach((softness, index) => {
            library.push({
                name: `natural-${index + 1}`,
                style: 'natural',
                image: createNaturalParticle(color, softness, shadow)
            });
        });
    }

    return library;
}
