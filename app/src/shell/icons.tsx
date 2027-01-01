const Icon = ({ d, fill }: { d: string; fill?: boolean }) => (
  <svg className={fill ? 'ic f' : 'ic'} viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>
);

export const ArrowRight = () => <Icon d="M5 12h14M13 6l6 6-6 6" />;
export const Back = () => <Icon d="M15 5l-7 7 7 7" />;
export const Forward = () => <Icon d="M9 5l7 7-7 7" />;
export const Home = () => <Icon d="M4 11l8-7 8 7v9H4z" />;
export const Play = () => <Icon d="M8 5v14l11-7z" fill />;
export const Crown = () => <Icon d="M3 19h18l1-12-5.5 4L12 4l-4.5 7L2 7z" fill />;
export const Star = () => <Icon d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z" fill />;
export const Lock = () => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
    <rect className="f" x="5" y="11" width="14" height="10" rx="3" stroke="none" fill="currentColor" /><path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);
