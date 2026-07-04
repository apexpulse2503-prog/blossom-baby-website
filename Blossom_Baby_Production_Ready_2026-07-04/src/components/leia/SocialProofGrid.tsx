import { socialProofMetrics } from '../../media/socialProof';
import { tr } from '../../localization/runtime';

export default function SocialProofGrid() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
      {socialProofMetrics.map(({ id, label, verifiedValue }) => (
        <div key={id} className="card-base p-5 text-center">
          <strong className="block font-serif text-2xl text-primary">
            {verifiedValue ?? '—'}
          </strong>
          <span className="block text-text-secondary text-xs mt-1">{label}</span>
          {verifiedValue === null && (
            <span className="sr-only">{tr('media.proof.awaitingVerification')}</span>
          )}
        </div>
      ))}
    </div>
  );
}
