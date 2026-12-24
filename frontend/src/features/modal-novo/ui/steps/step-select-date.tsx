'use client';
import { StepperContent, useStepper } from '@/entities/stepper/ui/stepper';
import { Button } from '@/shared/ui/button';
import { Calendar } from '@/shared/ui/calendar';
import { Separator } from '@/shared/ui/separator';
import { useCallback, useEffect, useState } from 'react';
import { useMediaQuery } from 'react-responsive';
import { getDatasRapidas } from '../../lib/datas-rapidas';
import { DialogOrDrawerHeader } from '../step-header';
import { SelecionarDataMobile } from './selecionar-data-mobile';

/** No celular a data só vale depois do "Aplicar"; no desktop, no clique. */
export function StepSelectDate() {
    const isMobile = useMediaQuery({ query: '(max-width: 1024px)' });
    const { previous, events } = useStepper();
    const [selected, setSelected] = useState<Date | undefined>();

    useEffect(() => {
        events.subscribe('onOpenDateStep', setSelected);
    }, []);

    const selectDate = useCallback(
        (date: Date | undefined) => {
            if (!date) return;
            setSelected(date);
            events.submit('onSelectDate', date);
            previous();
        },
        [events, previous],
    );

    return (
        <StepperContent value="calendario" level={2} className="lg:w-fit">
            <DialogOrDrawerHeader
                title={'Selecionar Data'}
                drawerSubtitle="Escolha o dia da movimentação"
                onBack={() => previous()}
            />
            {isMobile ? (
                <SelecionarDataMobile
                    data={selected}
                    onCancelar={previous}
                    onAplicar={selectDate}
                />
            ) : (
                <div className="flex gap-2">
                    <div className="flex flex-col gap-2">
                        {getDatasRapidas().map(({ label, data }) => (
                            <Button
                                key={label}
                                variant="ghost"
                                size="sm"
                                className="justify-start text-nowrap"
                                onClick={() => selectDate(data)}
                            >
                                {label}
                            </Button>
                        ))}
                    </div>
                    <Separator orientation="vertical" />
                    <Calendar
                        mode="single"
                        defaultMonth={selected}
                        selected={selected}
                        onSelect={selectDate}
                        className="w-[300px]"
                    />
                </div>
            )}
        </StepperContent>
    );
}
