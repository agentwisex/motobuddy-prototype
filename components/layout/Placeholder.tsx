import Screen from "./Screen";

type PlaceholderProps = {
  title: string;
  route: string;
  group: string;
};

export default function Placeholder({ title, route, group }: PlaceholderProps) {
  return (
    <Screen>
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="w-full rounded-2xl bg-white px-6 py-8 text-center shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
          <p className="text-xs font-medium uppercase tracking-wider text-brand-dark">
            {group}
          </p>
          <h1 className="mt-2 text-2xl font-semibold text-ink">{title}</h1>
          <p className="mt-1 text-sm text-muted">Route: {route}</p>
          <p className="mt-6 text-xs text-muted">Placeholder — UI coming soon.</p>
        </div>
      </div>
    </Screen>
  );
}
