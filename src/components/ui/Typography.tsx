import type { ElementType, ReactNode } from 'react';
import './Typography.scss';

type TypographyVariant =
  | 'display'
  | 'h1'
  | 'h2'
  | 'h3'
  | 'body-lg'
  | 'body'
  | 'body-sm'
  | 'nav'
  | 'footer'
  | 'timer';

type TypographyColor = 'dark' | 'gray' | 'light';

interface Props {
  variant?: TypographyVariant;
  color?: TypographyColor;
  component?: ElementType;
  className?: string;
  children: ReactNode;
}

const Typography = ({
  variant = 'body',
  color = 'dark',
  component: Component = 'div',
  className = '',
  children,
}: Props) => {
  const classes = [
    'typo',
    `typo--${variant}`,
    `typo--color-${color}`,
    className
  ].filter(Boolean).join(' ');

  return <Component className={classes}>{children}</Component>;
};

export default Typography;