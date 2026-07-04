import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export function FeatureCard({ icon: Icon, title, description }: FeatureCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-[8px] border border-white/[0.09] bg-white/[0.045] p-6 shadow-[0_18px_70px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-[#ff6265]/45 hover:bg-white/[0.065]">
      <div className="mb-6 flex size-11 items-center justify-center rounded-[8px] border border-white/[0.1] bg-white/[0.055] text-[#ff6b6d] shadow-[0_0_28px_rgba(255,98,101,0.14)] transition duration-300 group-hover:border-[#ff6265]/45">
        <Icon aria-hidden="true" size={21} strokeWidth={1.8} />
      </div>
      <h3 className="font-display text-xl font-bold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-zinc-400">{description}</p>
    </article>
  );
}
