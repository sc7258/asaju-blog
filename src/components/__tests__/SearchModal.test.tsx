import { render, screen, fireEvent } from '@testing-library/react';
import SearchModal from '../SearchModal';

describe('SearchModal', () => {
  const posts = [
    { slug: 'react', title: 'React 19', date: '2026-05-15', category: 'Dev' },
    { slug: 'next', title: 'Next.js App Router', date: '2026-05-16', category: 'Dev' }
  ];

  it('renders nothing when isOpen is false', () => {
    const { container } = render(<SearchModal isOpen={false} onClose={jest.fn()} posts={posts} />);
    expect(container).toBeEmptyDOMElement();
  });

  it('renders search input when isOpen is true', () => {
    render(<SearchModal isOpen={true} onClose={jest.fn()} posts={posts} />);
    expect(screen.getByPlaceholderText('검색어를 입력하세요...')).toBeInTheDocument();
  });

  it('filters posts based on search query', () => {
    render(<SearchModal isOpen={true} onClose={jest.fn()} posts={posts} />);
    const input = screen.getByPlaceholderText('검색어를 입력하세요...');
    
    fireEvent.change(input, { target: { value: 'React' } });
    
    expect(screen.getByText('React 19')).toBeInTheDocument();
    expect(screen.queryByText('Next.js App Router')).not.toBeInTheDocument();
  });
});
