import { render, screen, fireEvent } from '@testing-library/react';
import SearchBar from '../components/SearchBar';

describe('SearchBar component - shows the search input and sends typed text to the parent page', () => {
    test('renders the input with the placeholder text from props', () => {
        render(<SearchBar value="" onChange={() => {}} placeholder="Search by country name..." />);
        expect(screen.getByPlaceholderText('Search by country name...')).toBeInTheDocument();
    });

    test('shows the current value passed in from the parent', () => {
        render(<SearchBar value="Peru" onChange={() => {}} placeholder="Search..." />);
        expect(screen.getByPlaceholderText('Search...')).toHaveValue('Peru');
    });

    test('sends the typed text to the parent through onChange (user interaction)', () => {
        const handleChange = vi.fn();
        render(<SearchBar value="" onChange={handleChange} placeholder="Search..." />);

        fireEvent.change(screen.getByPlaceholderText('Search...'), { target: { value: 'Peru' } });

        expect(handleChange).toHaveBeenCalledWith('Peru');
    });
});