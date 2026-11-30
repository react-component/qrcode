import type { HTMLAttributes } from 'react';
import type { QRProps } from '@rc-component/qrcode';

// Check composition with React attributes under exactOptionalPropertyTypes.
export interface WrappedQRProps
  extends Pick<QRProps, 'style' | 'title'>,
    Pick<HTMLAttributes<HTMLDivElement>, 'style' | 'title'> {}
