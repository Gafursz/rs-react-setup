import { render, screen } from '@testing-library/react';
import { ProductList } from './ProductList';
import type { Product } from '../types/Product';

const mockProducts: Product[] = [
  {
    id: 1,
    title: 'Wireless Headphones',
    price: 49.99,
    description: 'Wireless Bluetooth headphones',
    category: 'electronics',
    image: '/headphones.jpg',
    rating: {
      rate: 4.5,
      count: 120,
    },
  },
  {
    id: 2,
    title: 'Mechanical Keyboard',
    price: 89,
    description: 'Mechanical gaming keyboard',
    category: 'electronics',
    image: '/keyboard.jpg',
    rating: {
      rate: 4.8,
      count: 200,
    },
  },
];

describe('ProductList', () => {
  it('renders all product cards', () => {
    render(<ProductList products={mockProducts} />);

    const productCards = screen.getAllByRole('article');

    expect(productCards).toHaveLength(2);
  });

  it('displays product information correctly', () => {
    render(<ProductList products={mockProducts} />);

    expect(screen.getByText('Wireless Headphones')).toBeInTheDocument();
    expect(screen.getByText('Mechanical Keyboard')).toBeInTheDocument();

    expect(screen.getByText('$49.99')).toBeInTheDocument();
    expect(screen.getByText('$89.00')).toBeInTheDocument();

    expect(screen.getByText('Rating: 4.5 / 5')).toBeInTheDocument();

    expect(screen.getByRole('img', { name: 'Wireless Headphones' })).toHaveAttribute(
      'src',
      '/headphones.jpg',
    );
  });

  it('renders no product cards when the product list is empty', () => {
    render(<ProductList products={[]} />);

    expect(screen.queryAllByRole('article')).toHaveLength(0);
  });
});
