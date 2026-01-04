"use client";

import { useState } from "react";
import { ProjectionInput, calculateEPFProjection } from "@/lib/calculator";
import { Inputs } from "./Inputs";
import { Results } from "./Results";
import { Strategy } from "./Strategy";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function Calculator() {
    const [input, setInput] = useState<ProjectionInput>({
        currentAge: 30,
        retirementAge: 55, // Standard withdrawal age
        currentBalance: 50000,
        currentSalary: 5000,
        employeeContributionRate: 0.11,
        employerContributionRate: 0.12, // Will be overridden dynamically in logic usually, but kept for state
        annualDividend: 0.055,
        annualSalaryIncrement: 0.03,
        monthlySelfContribution: 0,
        targetAmount: 1000000,
        salaryCap: 20000,
    });

    const result = calculateEPFProjection(input);

    return (
        <div className="w-full px-4 h-full lg:h-[calc(100vh-1rem)] py-2 lg:overflow-hidden overflow-x-hidden flex flex-col">
            <div className="mb-2 space-y-1 flex-none px-2">
                <h1 className="text-2xl font-extrabold tracking-tight text-white lg:text-3xl">
                    KWSP <span className="text-emerald-500">Millionaire</span> Simulator
                </h1>
            </div>

            <div className="grid lg:grid-cols-12 gap-4 flex-1 lg:min-h-0">
                {/* Column 1: Inputs (Left Sidebar) */}
                <div className="lg:col-span-3 lg:h-full lg:overflow-y-auto lg:pr-1 custom-scrollbar">
                    <Inputs input={input} onChange={setInput} />
                </div>

                {/* Column 2: Main Stage (Right - Results Top, Strategy Bottom) */}
                <div className="lg:col-span-9 lg:h-full lg:overflow-y-auto lg:px-2 custom-scrollbar flex flex-col gap-4">
                    {/* Top: Visualization (Flex-1 calls attention) */}
                    <div className="flex-1 min-h-0">
                        <Results result={result} targetAmount={input.targetAmount} />
                    </div>

                    {/* Bottom: Strategy Row */}
                    <div className="flex-none pt-4 border-t border-slate-800">
                        <div className="flex items-center gap-4 mb-3">
                            <h2 className="text-lg font-bold text-white shrink-0">Strategy & Breakdown</h2>
                            <div className="h-px bg-slate-800 flex-1"></div>
                        </div>
                        <Strategy input={input} currentResult={result} />
                    </div>
                </div>
            </div>
        </div>
    );
}
