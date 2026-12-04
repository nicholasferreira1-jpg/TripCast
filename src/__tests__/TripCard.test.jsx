import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import TripCard from '../components/TripCard';

describe('TripCard component - displays one trip with Delete and Details actions', () => {
    const trip = {
        id: '1',
        name: 'Brazil and Peru',
        stops: [
            { code: 'BR', name: 'Brazil' },
            { code: 'PE', name: 'Peru' },
        ],
    };

    test('renders the trip name and how many stops it has', () => {
        render(
            <MemoryRouter>
                <TripCard trip={trip} onDelete={() => {}} />
            </MemoryRouter>
        );

        expect(screen.getByText('Brazil and Peru')).toBeInTheDocument();
        expect(screen.getByText('2 stops')).toBeInTheDocument();
    });

    test('links to the dynamic route for this trip', () => {
        render(
            <MemoryRouter>
                <TripCard trip={trip} onDelete={() => {}} />
            </MemoryRouter>
        );

        expect(screen.getByText('Details')).toHaveAttribute('href', '/trips/1');
    });

    test('calls onDelete with the trip id when Delete is clicked (user interaction)', () => {
        const handleDelete = vi.fn();
        render(
            <MemoryRouter>
                <TripCard trip={trip} onDelete={handleDelete} />
            </MemoryRouter>
        );

        fireEvent.click(screen.getByText('Delete'));

        expect(handleDelete).toHaveBeenCalledTimes(1);
        expect(handleDelete).toHaveBeenCalledWith('1');
    });
});