import type { ReactNode } from 'react';
import type { LeiaEntryPointConfiguration } from './entryPoints';

type GlobalLeiaEntryPointProps = {
  configuration: LeiaEntryPointConfiguration;
  children: ReactNode;
};

export default function GlobalLeiaEntryPoint({
  configuration,
  children,
}: GlobalLeiaEntryPointProps) {
  if (!configuration.enabled) return null;
  return <>{children}</>;
}
