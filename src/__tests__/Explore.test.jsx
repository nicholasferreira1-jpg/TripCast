import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Explore from '../pages/Explore';
import { getCountries } from '../utils/api';

vi.mock('../utils/api');

describe('Explore page - fetches countries from the API and lets the user search them', () => {
    const mockCountries = [
        { code: 'BR', name: 'Brazil', flag: 'br.png', region: 'Americas', capital: 'Brasília' },
        { code: 'PE', name: 'Peru', flag: 'pe.png', region: 'Americas', capital: 'Lima' },
        { code: 'JP', name: 'Japan', flag: 'jp.png', region: 'Asia', capital: 'Tokyo' },
    ];

    const renderExplore = () => {
        render(
            <MemoryRouter>
                <Explore />
            </MemoryRouter>
        );
    };

    beforeEach(() => {
        getCountries.mockReset();
    });

    test('shows the loading spinner while the countries are being fetched', () => {
        getCountries.mockReturnValue(new Promise(() => {}));

        renderExplore();

        expect(screen.getByText('Loading...')).toBeInTheDocument();
    });

    test('shows the countries returned by the API', async () => {
        getCountries.mockResolvedValue(mockCountries);

        renderExplore();

        expect(await screen.findByText('Brazil')).toBeInTheDocument();
        expect(screen.getByText('Peru')).toBeInTheDocument();
        expect(screen.getByText('Japan')).toBeInTheDocument();
        expect(getCountries).toHaveBeenCalledTimes(1);
    });

    test('shows an error message when the API request fails', async () => {
        getCountries.mockRejectedValue(new Error('Network error'));

        renderExplore();

        expect(await screen.findByText('Oops! Something went wrong')).toBeInTheDocument();
        expect(screen.getByText('Failed to fetch countries. Please try again later.')).toBeInTheDocument();    });

    test('filters the countries as the user types in the search box (user interaction)', async () => {
        getCountries.mockResolvedValue(mockCountries);
        renderExplore();
        await screen.findByText('Brazil');

        fireEvent.change(screen.getByPlaceholderText('Search by country name...'), { target: { value: 'pe' } });

        expect(screen.getByText('Peru')).toBeInTheDocument();
        expect(screen.queryByText('Brazil')).not.toBeInTheDocument();
        expect(screen.queryByText('Japan')).not.toBeInTheDocument();
    });
});