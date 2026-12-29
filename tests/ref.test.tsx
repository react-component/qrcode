import { render } from '@testing-library/react';
import React from 'react';
import { QRCodeCanvas } from '../src/QRCodeCanvas';

describe('QRCodeCanvas refs', () => {
  it('runs callback cleanup on replacement and unmount in React 19', () => {
    const firstCleanup = jest.fn();
    const secondCleanup = jest.fn();
    const first = jest.fn(() => firstCleanup);
    const second = jest.fn(() => secondCleanup);
    const { rerender, unmount } = render(
      <QRCodeCanvas value="qr" ref={first} />,
    );

    rerender(<QRCodeCanvas value="qr" ref={second} />);
    expect(firstCleanup).toHaveBeenCalledTimes(1);
    expect(secondCleanup).not.toHaveBeenCalled();

    unmount();
    expect(secondCleanup).toHaveBeenCalledTimes(1);
    expect(first).toHaveBeenCalledTimes(1);
    expect(second).toHaveBeenCalledTimes(1);
  });

  it('clears ordinary callback refs and object refs', () => {
    const callback = jest.fn();
    const ref = React.createRef<HTMLCanvasElement>();
    const { rerender, unmount } = render(
      <QRCodeCanvas value="qr" ref={callback} />,
    );
    expect(callback).toHaveBeenCalledWith(expect.any(HTMLCanvasElement));

    rerender(<QRCodeCanvas value="qr" ref={ref} />);
    expect(callback).toHaveBeenLastCalledWith(null);
    expect(ref.current).toBeInstanceOf(HTMLCanvasElement);

    unmount();
    expect(ref.current).toBeNull();
  });
});
