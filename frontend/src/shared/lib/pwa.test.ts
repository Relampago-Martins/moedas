import { describe, expect, it } from 'vitest';
import { isIos } from './pwa';

const nav = (userAgent: string, platform = '', maxTouchPoints = 0) => ({
    userAgent,
    platform,
    maxTouchPoints,
});

describe('isIos', () => {
    it('reconhece iPhone no Safari e no Chrome', () => {
        expect(
            isIos(
                nav(
                    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 Version/18.2 Mobile/15E148 Safari/604.1',
                    'iPhone',
                ),
            ),
        ).toBe(true);
        expect(
            isIos(
                nav(
                    'Mozilla/5.0 (iPhone; CPU iPhone OS 18_2 like Mac OS X) AppleWebKit/605.1.15 CriOS/131.0 Mobile/15E148 Safari/604.1',
                    'iPhone',
                ),
            ),
        ).toBe(true);
    });

    it('reconhece iPad que se apresenta como Mac', () => {
        expect(
            isIos(
                nav(
                    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.2 Safari/605.1.15',
                    'MacIntel',
                    5,
                ),
            ),
        ).toBe(true);
    });

    it('não confunde Mac, Android e Windows', () => {
        expect(
            isIos(
                nav(
                    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.2 Safari/605.1.15',
                    'MacIntel',
                    0,
                ),
            ),
        ).toBe(false);
        expect(
            isIos(
                nav(
                    'Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/131.0 Mobile Safari/537.36',
                    'Linux armv81',
                    5,
                ),
            ),
        ).toBe(false);
        expect(
            isIos(
                nav(
                    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36',
                    'Win32',
                    0,
                ),
            ),
        ).toBe(false);
    });
});
