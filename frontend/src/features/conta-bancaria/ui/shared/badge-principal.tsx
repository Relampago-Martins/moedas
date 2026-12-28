import { cn } from '@/shared/lib/utils';

/** Selo da conta que já vem escolhida nos formulários. */
export function BadgePrincipal({ className }: { className?: string }) {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary',
                className,
            )}
        >
            <i className="ph-fill ph-star flex text-[0.7rem]" aria-hidden />
            Principal
        </span>
    );
}
