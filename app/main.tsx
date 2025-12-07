"use client"


import {useCurrentLocale, useLocaleChange} from "@/lib/i18n/utils";
import {useTranslation} from "react-i18next";
import {hasEnvVars} from "@/lib/utils";
import {EnvVarWarning} from "@/components/env-var-warning";
import {AuthButton} from "@/components/auth-button";
import {Suspense} from "react";
import {LanguageSelector} from "@/components/language-selector";
import {ThemeSwitcher} from "@/components/theme-switcher";

export function Main() {
    const locale = useCurrentLocale()
    const {t} = useTranslation();
    const changeLocale = useLocaleChange();
    const handleLanguageChange = (newLanguage: string) => {
        changeLocale(newLanguage);
    };
    return (
        <main className="min-h-screen flex flex-col items-center">
            <div className="flex-1 w-full flex flex-col gap-20 items-center">
                <nav className="w-full flex justify-center border-b border-b-foreground/10 h-16">
                    <div className="w-full max-w-5xl flex justify-between items-center p-3 px-5 text-sm">
                        <div className="flex gap-5 items-center justify-between font-semibold">
                            <h1>Poems sharing</h1>
                        </div>
                        <div className={"flex justify-between gap-4"}> {!hasEnvVars ? (
                            <EnvVarWarning/>
                        ) : (
                            <Suspense>
                                <AuthButton/>
                            </Suspense>
                        )}
                            <LanguageSelector handleLanguageChange={handleLanguageChange} currentLocale={locale}/>
                            <ThemeSwitcher/></div>
                    </div>
                </nav>
                <div className="flex-1 flex flex-col gap-20 max-w-5xl p-5">

                    <main className="flex-1 flex flex-col gap-6 px-4">

                    </main>
                </div>

                <footer
                    className="w-full flex items-center justify-center border-t mx-auto text-center text-xs gap-8 py-16">


                </footer>
            </div>
        </main>
    );
}