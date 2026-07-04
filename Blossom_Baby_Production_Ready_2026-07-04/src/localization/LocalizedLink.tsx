import type { ComponentProps } from 'react';
import { Link } from 'react-router-dom';
import { useLocalization } from './useLocalization';

type LocalizedLinkProps = Omit<ComponentProps<typeof Link>, 'to'> & {
  to: string;
};

export default function LocalizedLink({ to, ...props }: LocalizedLinkProps) {
  const { localizePath } = useLocalization();
  return <Link to={localizePath(to)} {...props} />;
}
