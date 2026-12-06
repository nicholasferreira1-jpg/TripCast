import { render, screen, fireEvent } from '@testing-library/react';
import NewTripForm from '../components/NewTripForm';

describe('NewTripForm component - validates the trip name and sends it to the parent with onCreate', () => {
    const submitName = (name) => {
        fireEvent.change(screen.getByLabelText('New trip name'), { target: { value: name } });
        fireEvent.click(screen.getByRole('button', { name: /Create trip/ }));
    };

    beforeEach(() => {
        sessionStorage.clear();
    });

    test('shows an error and does not create a trip when the name is empty', () => {
        const handleCreate = vi.fn();
        render(<NewTripForm onCreate={handleCreate} />);

        submitName('');

        expect(screen.getByText('Please enter a trip name.')).toBeInTheDocument();
        expect(handleCreate).not.toHaveBeenCalled();
    });

    test('shows an error when the name is longer than 40 characters (edge case)', () => {
        const handleCreate = vi.fn();
        render(<NewTripForm onCreate={handleCreate} />);

        submitName('a'.repeat(41));

        expect(screen.getByText('Trip name must be 40 characters or less.')).toBeInTheDocument();
        expect(handleCreate).not.toHaveBeenCalled();
    });

    test('sends the trip name to onCreate and shows a success message (user interaction)', () => {
        const handleCreate = vi.fn();
        render(<NewTripForm onCreate={handleCreate} />);

        submitName('Summer in Brazil');

        expect(handleCreate).toHaveBeenCalledWith('Summer in Brazil');
        expect(screen.getByText(/Summer in Brazil was created!/)).toBeInTheDocument();
        expect(screen.getByLabelText('New trip name')).toHaveValue('');
    });

    test('removes HTML characters from the trip name before creating it (XSS protection)', () => {
        const handleCreate = vi.fn();
        render(<NewTripForm onCreate={handleCreate} />);

        submitName('<b>Peru</b>');

        expect(handleCreate).toHaveBeenCalledWith('bPeru/b');
    });

    test('blocks the form when the CSRF token does not match (CSRF protection)', () => {
        const handleCreate = vi.fn();
        render(<NewTripForm onCreate={handleCreate} />);
        sessionStorage.setItem('csrfToken', 'a-different-token');

        submitName('Summer in Brazil');

        expect(screen.getByText('Your session has expired. Please refresh the page and try again.')).toBeInTheDocument();
        expect(handleCreate).not.toHaveBeenCalled();
    });
});