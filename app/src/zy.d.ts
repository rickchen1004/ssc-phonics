import type { DetailedHTMLProps, HTMLAttributes } from 'react';

type Zy = DetailedHTMLProps<HTMLAttributes<HTMLElement> & { class?: string }, HTMLElement>;

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements { 'zy-z': Zy; 'zy-s': Zy; 'zy-t': Zy }
  }
}
