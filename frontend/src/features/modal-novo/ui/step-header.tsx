import { cn } from '@/shared/lib/utils';
import { Button } from '@/shared/ui/button';
import { DialogClose, DialogHeader, DialogTitle } from '@/shared/ui/dialog';
import {
    DrawerDescription,
    DrawerHeader,
    DrawerTitle,
} from '@/shared/ui/drawer';
import { ChevronLeft, X } from 'lucide-react';
import { useMediaQuery } from 'react-responsive';

type DialogOrDrawerHeaderProps = {
    title: React.ReactNode;
    onBack?: () => void;
    withBackButton?: boolean;
    /** Classes do título, para trocar a cor (ex.: sobre um header colorido). */
    titleClassName?: string;
    /** Linha de apoio abaixo do título, só na drawer do celular. */
    drawerSubtitle?: string;
};

export function DialogOrDrawerHeader({
    title,
    withBackButton = true,
    onBack,
    titleClassName,
    drawerSubtitle,
}: DialogOrDrawerHeaderProps) {
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });

    return isMobile ? (
        <DrawerHeader className="px-0 pt-1">
            <DrawerTitle
                className={cn(
                    'mb-2 flex justify-between text-xl text-primary',
                    drawerSubtitle && 'mb-0 items-center',
                    titleClassName,
                )}
            >
                <div className="w-6">
                    {withBackButton && (
                        <Button
                            variant={'ghost'}
                            className="p-0 pr-4"
                            onClick={onBack}
                        >
                            <ChevronLeft className="h-6 w-6" />
                        </Button>
                    )}
                </div>
                {title}
                <div className="w-6"></div>
            </DrawerTitle>
            {drawerSubtitle && (
                <DrawerDescription className="-mt-2 text-center">
                    {drawerSubtitle}
                </DrawerDescription>
            )}
        </DrawerHeader>
    ) : (
        <DialogHeader>
            <DialogTitle
                className={cn(
                    'mb-2 flex items-center justify-between pb-4 text-xl text-primary',
                    titleClassName,
                )}
            >
                <div className="w-5">
                    {withBackButton && (
                        <Button
                            variant={'ghost'}
                            className="h-full p-0 pr-2"
                            onClick={onBack}
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </Button>
                    )}
                </div>
                {title}
                <DialogClose className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                    <X className="h-5 w-5" />
                    <span className="sr-only">Close</span>
                </DialogClose>
            </DialogTitle>
        </DialogHeader>
    );
}
