import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import CountryCard from '../components/CountryCard';

describe('CountryCard component - displays one country and links to its detail page', () => {
    const country = {
        code: 'BR',
        name: 'Brazil',
        flag: 'https://flags.restcountries.com/v5/w640/br.png',
        region: 'Americas',
        capital: 'Brasília',
    };

    test('renders the country name, region and capital from props', () => {
        render(
            <MemoryRouter>
                <CountryCard country={country} />
            </MemoryRouter>
        );
        expect(screen.getByText('Brazil')).toBeInTheDocument();
        expect(screen.getByText('Americas - Brasília')).toBeInTheDocument();
    });

    test('renders the flag image with descriptive alt text', () => {
        render(
            <MemoryRouter>
                <CountryCard country={country} />
            </MemoryRouter>
        );
        const flag = screen.getByAltText('Flag of Brazil');
        expect(flag).toHaveAttribute('src', country.flag);
    });

    test('links to the dynamic route for this country', () => {
        render(
            <MemoryRouter>
                <CountryCard country={country} />
            </MemoryRouter>
        );
        expect(screen.getByRole('link')).toHaveAttribute('href', '/countries/BR');
    });
});