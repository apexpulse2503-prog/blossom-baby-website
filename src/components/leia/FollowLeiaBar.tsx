import FollowLeia from './FollowLeia';

export default function FollowLeiaBar() {
  return (
    <div className="bg-white border-y border-primary/10 px-4 py-4">
      <div className="max-w-7xl mx-auto flex justify-center sm:justify-end">
        <FollowLeia variant="compact" />
      </div>
    </div>
  );
}
