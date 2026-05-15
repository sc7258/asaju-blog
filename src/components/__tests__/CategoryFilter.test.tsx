import { render, screen, fireEvent } from '@testing-library/react';
import CategoryFilter from '../CategoryFilter';

describe('CategoryFilter', () => {
  const categories = ['Development', 'Life'];

  it('renders all categories including "All Posts"', () => {
    render(<CategoryFilter categories={categories} currentCategory="All" onCategorySelect={jest.fn()} />);
    expect(screen.getByText('All Posts')).toBeInTheDocument();
    expect(screen.getByText('Development')).toBeInTheDocument();
    expect(screen.getByText('Life')).toBeInTheDocument();
  });

  it('calls onCategorySelect when a category is clicked', () => {
    const handleSelect = jest.fn();
    render(<CategoryFilter categories={categories} currentCategory="All" onCategorySelect={handleSelect} />);
    
    fireEvent.click(screen.getByText('Development'));
    expect(handleSelect).toHaveBeenCalledWith('Development');
  });

  it('highlights the currently selected category', () => {
    render(<CategoryFilter categories={categories} currentCategory="Development" onCategorySelect={jest.fn()} />);
    const activeItem = screen.getByText('Development');
    expect(activeItem).toHaveClass('font-bold'); // Assuming active state applies bold text
  });
});
