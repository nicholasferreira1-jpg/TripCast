
describe('API functions - fetch and format data from REST Countries and Open-Meteo', () => {
    let api;

    const apiBrazil = {
        names: { common: 'Brazil' },
        codes: { alpha_2: 'BR' },
        flag: { url_png: 'https://flags.restcountries.com/v5/w640/br.png' },
        region: 'Americas',
        capitals: [{ name: 'Brasília', coordinates: { lat: -15.79, lng: -47.88 } }],
        currencies: [{ name: 'Brazilian real', symbol: 'R$' }],
    };

    // Helper that makes fetch return a successful response with the given JSON
    const mockSuccess = (json) => {
        global.fetch = vi.fn().mockResolvedValue({ ok: true, json: () => Promise.resolve(json) });
    };
    // Helper that makes fetch return an error status, like 403 Forbidden or 500
    const mockErrorStatus = (status) => {
        global.fetch = vi.fn().mockResolvedValue({ ok: false, status });
    };
    // resetModules + import gives every test a fresh copy, so saved data doesn't leak between tests.
    beforeEach(async () => {
        vi.resetModules();
        api = await import('../utils/api');
    });

    test('getCountry turns the API data into the simple shape the app uses', async () => {
        mockSuccess({ data: { objects: [apiBrazil] } });

        const country = await api.getCountry('BR');

        expect(country).toEqual({
            code: 'BR',
            name: 'Brazil',
            flag: 'https://flags.restcountries.com/v5/w640/br.png',
            region: 'Americas',
            capital: 'Brasília',
            lat: -15.79,
            lng: -47.88,
            currency: 'Brazilian real (R$)',
        });
    });

    test('getCountry sends the API key in the Authorization header', async () => {
        mockSuccess({ data: { objects: [apiBrazil] } });

        await api.getCountry('BR');

        const options = fetch.mock.calls[0][1];
        expect(options.headers.Authorization).toMatch(/^Bearer /);
        expect(options.referrerPolicy).toBe('no-referrer');
    });

    test('getCountry throws an error when the API refuses the request (403)', async () => {
        mockErrorStatus(403);

        await expect(api.getCountry('BR')).rejects.toThrow('Could not load country');
    });

    test('getCountry handles a place with no capital and no currency (edge case)', async () => {
        mockSuccess({
            data: {
                objects: [{ ...apiBrazil, names: { common: 'Bouvet Island' }, capitals: [], currencies: [] }],
            },
        });

        const country = await api.getCountry('BV');

        expect(country.capital).toBe('None');
        expect(country.currency).toBe('None');
        expect(country.lat).toBeUndefined();
    });

    test('getCountries combines the pages and skips places without a country code', async () => {
        mockSuccess({
            data: { objects: [apiBrazil, { ...apiBrazil, codes: { alpha_2: '' }, names: { common: 'Abkhazia' } }] },
        });

        const countries = await api.getCountries();

        expect(fetch).toHaveBeenCalledTimes(3);
        expect(countries.every(country => country.code !== '')).toBe(true);
        expect(countries.some(country => country.name === 'Abkhazia')).toBe(false);
    });

    test('getCountries only calls the API once and reuses the saved list', async () => {
        mockSuccess({ data: { objects: [apiBrazil] } });

        await api.getCountries();
        await api.getCountries();

        expect(fetch).toHaveBeenCalledTimes(3);
    });

    test('getCountries throws when the server fails (500) so the page can show an error', async () => {
        mockErrorStatus(500);

        await expect(api.getCountries()).rejects.toThrow('Could not load countries');
    });

    test('getWeather returns the forecast data from Open-Meteo', async () => {
        const forecast = { daily: { time: ['2026-12-06'], temperature_2m_max: [84], temperature_2m_min: [65] } };
        mockSuccess(forecast);

        const weather = await api.getWeather(-15.79, -47.88);

        expect(weather).toEqual(forecast);
        expect(fetch.mock.calls[0][0]).toContain('latitude=-15.79');
        expect(fetch.mock.calls[0][0]).toContain('longitude=-47.88');
    });

    test('getWeather throws when there is no internet connection', async () => {
        global.fetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));

        await expect(api.getWeather(-15.79, -47.88)).rejects.toThrow('Failed to fetch');
    });
});