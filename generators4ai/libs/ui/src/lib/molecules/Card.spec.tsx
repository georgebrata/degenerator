import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Card } from './Card';

describe('Card', () => {
  it('should render children', () => {
    render(
      <Card>
        <div>Card Content</div>
      </Card>
    );
    expect(screen.getByText('Card Content')).toBeInTheDocument();
  });

  it('should apply custom sx styles', () => {
    render(
      <Card sx={{ padding: 4 }}>
        <div>Styled Card</div>
      </Card>
    );
    const card = screen.getByText('Styled Card').parentElement;
    expect(card).toHaveStyle({ padding: '32px' }); // MUI converts 4 to 32px
  });

  it('should render with elevation', () => {
    render(
      <Card elevation={3}>
        <div>Elevated Card</div>
      </Card>
    );
    const card = screen.getByText('Elevated Card').parentElement;
    expect(card).toHaveClass('MuiPaper-elevation3');
  });
});
