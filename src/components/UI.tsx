import { useEffect, useId, useRef, useState, type ReactNode, type CSSProperties } from 'react';
import {
  Users,
  Drama,
  Languages,
  Award,
  Anchor,
  BookOpen,
  Brain,
  Building2,
  Car,
  Clapperboard,
  Compass,
  Cpu,
  Flag,
  Flame,
  Footprints,
  Gamepad2,
  Globe,
  Image,
  Joystick,
  Landmark,
  Map,
  Medal,
  Microscope,
  Mountain,
  PawPrint,
  Rocket,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
  Trophy,
  Tv,
  Utensils,
  X,
  CircleHelp,
  type LucideIcon,
} from 'lucide-react';
import type { CategoryMeta } from '../schema/pack';

const icons: Record<string, LucideIcon> = {
  Users,
  Drama,
  Languages,
  Award,
  Anchor,
  BookOpen,
  Brain,
  Building2,
  Car,
  Clapperboard,
  Compass,
  Cpu,
  Flag,
  Flame,
  Footprints,
  Gamepad2,
  Globe,
  Image,
  Joystick,
  Landmark,
  Map,
  Medal,
  Microscope,
  Mountain,
  PawPrint,
  Rocket,
  Scale,
  Shield,
  ShieldCheck,
  Sparkles,
  Trophy,
  Tv,
  Utensils,
};

export function CategoryIcon({
  category,
}: {
  category: Pick<CategoryMeta, 'icon' | 'accentColor'>;
}) {
  const Icon = icons[category.icon] ?? CircleHelp;
  return (
    <span className="symbol" style={accent(category.accentColor)}>
      <Icon />
    </span>
  );
}

export function CategoryArtwork({
  category,
}: {
  category: Pick<CategoryMeta, 'id' | 'titleAr' | 'icon' | 'accentColor'>;
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [category.id]);

  if (failed) {
    return <CategoryIcon category={category} />;
  }

  return (
    <span className="cat-art" style={accent(category.accentColor)}>
      <img
        src={`${import.meta.env.BASE_URL}assets/categories/${category.id}.webp`}
        alt={category.titleAr}
        loading="lazy"
        decoding="async"
        draggable={false}
        onError={() => setFailed(true)}
      />
    </span>
  );
}

export function accent(color: string) {
  return { '--accent': color } as CSSProperties;
}

export function Modal({
  title,
  close,
  children,
}: {
  title: string;
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  useEffect(() => {
    const element = ref.current!;
    element.showModal();
    return () => element.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={id}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <div className="stack p-5 md:p-7">
        <div className="row">
          <h2 id={id}>{title}</h2>
          <button className="icon ms-auto" onClick={close} aria-label="إغلاق">
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export function Emblem() {
  return <img className="emblem" alt="" src={import.meta.env.BASE_URL + 'favicon.svg'} />;
}

export function Ladder({
  count,
  free = 0,
  live = false,
  next,
}: {
  count: number;
  free?: number;
  live?: boolean;
  next: () => void;
}) {
  return (
    <div className="row ladder">
      <button className="btn" onClick={next} disabled={count >= 2}>
        {count === 2 ? 'اكتملت التلميحات' : count ? 'التلميح الثاني' : 'التلميح الأول'}
      </button>
      <div className="row" aria-label="سلم التلميحات">
        {(live ? ['3', '2', '1'] : ['100%', '67%', '33%']).map((label, i) => (
          <span className={count - free === i ? 'current' : ''} key={label}>
            <bdi dir="ltr">{label}</bdi>
          </span>
        ))}
      </div>
    </div>
  );
}
