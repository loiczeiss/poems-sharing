"use client";

import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from '@/components/ui/select';
import { Globe } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface LanguageSelectorProps {
    handleLanguageChange: (value: string) => void;
    currentLocale: string;
}

export function LanguageSelector(props: LanguageSelectorProps) {
    const { handleLanguageChange, currentLocale } = props;
    const { t } = useTranslation('common');

    return (
        <div className="text-ghost-white flex items-center space-x-2">
            <Globe className="text-ghost-white h-4 w-4" aria-hidden="true" focusable="false" />
            <Select defaultValue={currentLocale} onValueChange={(value: string) => handleLanguageChange(value)}>
                <SelectTrigger
                    aria-label={t('language.selectLabel')}
                    className={'[&>svg]:text-ghost-white border-ghost-white/75 bg-transparent'}
                >
                    <SelectValue placeholder={'en'} className={'text-ghost-white'} />
                </SelectTrigger>
                <SelectContent className={'border-ghost-white text-ghost-white bg-transparent'}>
                    <SelectItem
                        className={'hover:bg-ghost-white focus:bg-ghost-white/25 text-ghost-white bg-transparent'}
                        value={'en'}
                    >
                        {t('language.en')}
                    </SelectItem>
                    <SelectItem
                        className={'hover:bg-ghost-white focus:bg-ghost-white/25 text-ghost-white bg-transparent'}
                        value={'fr'}
                    >
                        {t('language.fr')}
                    </SelectItem>
                    <SelectItem
                        className={'hover:bg-ghost-white focus:bg-ghost-white/25 text-ghost-white bg-transparent'}
                        value={'nl'}
                    >
                        {t('language.nl')}
                    </SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
}
