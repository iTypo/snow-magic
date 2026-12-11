<?php

declare(strict_types=1);

/*
 * SnowMagic
 *
 * Copyright (C) Roland Spiersch
 * https://www.spiersch.com
 *
 * SPDX-License-Identifier: GPL-2.0-or-later
 */

if (PHP_SAPI !== 'cli') {
    exit(1);
}

$directory = dirname(__DIR__) . '/Resources/Public/JavaScript';

$modules = [
    'snowflakes.js' => [],
    'schedule.js' => [],
    'snowfall.js' => [
        'snowflakes.js',
    ],
    'snow-magic.js' => [
        'snowfall.js',
        'schedule.js',
    ],
];

$versions = [];

foreach ($modules as $filename => $dependencies) {
    $path = $directory . '/' . $filename;

    if (!is_file($path)) {
        throw new RuntimeException(
            'File not found: ' . $path
        );
    }

    $content = file_get_contents($path);

    if ($content === false) {
        throw new RuntimeException(
            'Unable to read: ' . $path
        );
    }

    $originalContent = $content;

    foreach ($dependencies as $dependency) {
        $pattern = '~(\./'
            . preg_quote($dependency, '~')
            . ')(?:\?v=[a-f0-9]+)?(?=[\'"])~';

        $content = preg_replace_callback(
            $pattern,
            static fn(array $matches): string =>
                $matches[1] . '?v=' . $versions[$dependency],
            $content,
            -1,
            $replacements
        );

        if ($content === null || $replacements === 0) {
            throw new RuntimeException(
                'Import not found: '
                . $dependency
                . ' in '
                . $filename
            );
        }
    }

    if ($content !== $originalContent) {
        if (file_put_contents($path, $content) === false) {
            throw new RuntimeException(
                'Unable to write: ' . $path
            );
        }

        $status = 'updated';
    } else {
        $status = 'unchanged';
    }

    $versions[$filename] = substr(
        hash('sha256', $content),
        0,
        16
    );

    printf(
        "%-20s %s [%s]\n",
        $filename,
        $versions[$filename],
        $status
    );
}

echo PHP_EOL;
echo "SnowMagic asset versioning completed." . PHP_EOL;
