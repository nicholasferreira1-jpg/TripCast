import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import { TripsProvider } from '../contexts/TripsContext';
import CountryDetail from '../pages/CountryDetail';
import { getCountry, getWeather } from '../utils/api';

vi.mock('../utils/api');

describe('Country Detail page - shows a country with its forecast and lets users add it to a trip', () => {
    const mockBrazil = {
        code: 'BR',
        name: 'Brazil',
        flag: 'br.png',
        region: 'Americas',
        capital: 'Brasília',
        lat: -15.79,
        lng: -47.88,
        currency: 'Brazilian real (R$)',
    };

    const mockWeather = {
        daily: {
            time: ['2026-12-07', '2026-12-08'],
            temperature_2m_max: [84, 86],
            temperature_2m_min: [65, 66],
        },
    };

    const logInAs = (username, role) => {
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({ username, role, exp: Date.now() + 60000 }));
        localStorage.setItem('authToken', `${header}.${payload}.mock-signature`);
    };

    const renderCountryPage = () => {
        render(
            <AuthProvider>
                <TripsProvider>
                    <MemoryRouter initialEntries={['/countries/BR']}>
                        <Routes>
                            <Route path="/countries/:code" element={<CountryDetail />} />
                        </Routes>
                    </MemoryRouter>
                </TripsProvider>
            </AuthProvider>
        );
    };

    beforeEach(() => {
        localStorage.clear();
        getCountry.mockReset();
        getWeather.mockReset();
        getCountry.mockResolvedValue(mockBrazil);
        getWeather.mockResolvedValue(mockWeather);
    });

    test('shows the country details and the forecast when both APIs work', async () => {
        renderCountryPage();

        expect(await screen.findByText('Brazil')).toBeInTheDocument();
        expect(screen.getByText(/Brasília/, { selector: 'p' })).toBeInTheDocument();
        expect(screen.getByText(/Brazilian real/)).toBeInTheDocument();

        expect(await screen.findByText('84° / 65°')).toBeInTheDocument();
        expect(getWeather).toHaveBeenCalledWith(-15.79, -47.88);
    });

    test('shows the full error page when the country cannot be loaded', async () => {
        getCountry.mockRejectedValue(new Error('Could not load country'));

        renderCountryPage();

        expect(await screen.findByText('Oops! Something went wrong')).toBeInTheDocument();
        expect(getWeather).not.toHaveBeenCalled();
    });

    test('still shows the country details when only the weather fails (instructor feedback)', async () => {
        getWeather.mockRejectedValue(new Error('Could not load weather'));

        renderCountryPage();

        expect(await screen.findByText('Brazil')).toBeInTheDocument();
        expect(await screen.findByText('The forecast is not available right now. Please try again later.')).toBeInTheDocument();
        expect(screen.queryByText('Oops! Something went wrong')).not.toBeInTheDocument();
    });

    test('asks guests to log in instead of showing the Add to trip button', async () => {
        renderCountryPage();
        await screen.findByText('Brazil');

        expect(screen.getByText(/to add Brazil to a trip/)).toBeInTheDocument();
        expect(screen.queryByRole('button', { name: /Add to trip/ })).not.toBeInTheDocument();
    });

    test('asks the user to choose a trip before adding (edge case)', async () => {
        logInAs('nick', 'traveler');
        renderCountryPage();
        await screen.findByText('Brazil');

        fireEvent.click(screen.getByRole('button', { name: /Add to trip/ }));

        expect(screen.getByText('Please choose a trip first.')).toBeInTheDocument();
    });

    test('adds the country to the chosen trip (critical user flow)', async () => {
        logInAs('nick', 'traveler');
        renderCountryPage();
        await screen.findByText('Brazil');

        fireEvent.change(screen.getByRole('combobox'), { target: { value: '2' } });
        fireEvent.click(screen.getByRole('button', { name: /Add to trip/ }));

        expect(screen.getByText('Brazil was added to Summer in Europe!')).toBeInTheDocument();
    });

    test('says the country is already in the trip instead of adding it twice (instructor feedback)', async () => {
        logInAs('nick', 'traveler');
        renderCountryPage();
        await screen.findByText('Brazil');

        fireEvent.change(screen.getByRole('combobox'), { target: { value: '1' } });
        fireEvent.click(screen.getByRole('button', { name: /Add to trip/ }));

        expect(screen.getByText('Brazil is already in Brazil and Peru.')).toBeInTheDocument();
        expect(screen.queryByText(/was added/)).not.toBeInTheDocument();
    });
});