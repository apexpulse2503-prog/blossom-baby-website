import AppRoutes from './routes/AppRoutes';
import SystemErrorBoundary from './components/SystemErrorBoundary';
import SystemErrorPage from './pages/SystemErrorPage';
import { clientErrorReporter } from './observability/clientReporter';
import { tr } from './localization/runtime';

export default function App() {
  return (
    <SystemErrorBoundary
      reporter={clientErrorReporter}
      fallback={({ reference, retry }) => (
        <SystemErrorPage
          status={500}
          title={tr('system.errorTitle')}
          description={tr('forms.error')}
          actionLabel={tr('system.retry')}
          reference={reference}
          onRetry={retry}
        />
      )}
    >
      <AppRoutes />
    </SystemErrorBoundary>
  );
}
