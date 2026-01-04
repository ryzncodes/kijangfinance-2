import {
    ProjectionInput,
    ProjectionResult,
    solveRequiredSalaryIncrement,
    solveRequiredSelfContribution,
    calculateEPFProjection
} from "@/lib/calculator";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Trophy, TrendingUp, PiggyBank } from "lucide-react";

interface StrategyProps {
    input: ProjectionInput;
    currentResult: ProjectionResult;
}

export function Strategy({ input, currentResult }: StrategyProps) {
    if (currentResult.achievedGoal) {
        return (
            <Card className="bg-emerald-950/30 border-emerald-900">
                <CardContent className="flex items-center gap-4">
                    <div className="p-3 bg-emerald-500/20 rounded-full">
                        <Trophy className="w-8 h-8 text-emerald-400" />
                    </div>
                    <div>
                        <h3 className="text-lg font-bold text-emerald-400">You are on track!</h3>
                        <p className="text-slate-400 text-sm">
                            Keep it up! You are projected to hit your goal at age <span className="text-white font-bold">{currentResult.ageHitGoal}</span>.
                        </p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    // Calculate solutions
    const requiredIncrement = solveRequiredSalaryIncrement(input);
    const requiredSelfContrib = solveRequiredSelfContribution(input);

    // Generate milestones for the Salary Path
    // We use the 'requiredIncrement' to project what salary should be
    const idealProjection = calculateEPFProjection({
        ...input,
        annualSalaryIncrement: requiredIncrement
    });

    // Extract a few key milestones (e.g. every 5 years or 3 points)
    const milestones = idealProjection.records.filter(r => r.isMilestone && r.age > input.currentAge).slice(0, 3);

    return (

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Account Breakdown (Left - 3 Cols) */}
            <div className="lg:col-span-3 space-y-3">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Projected Breakdown</p>
                <div className="grid grid-cols-3 gap-3">
                    <Card className="bg-slate-900 border-emerald-900/50 p-4 flex flex-col justify-between h-full">
                        <p className="text-emerald-400 text-[10px] font-medium uppercase">Akaun Persaraan (75%)</p>
                        <div className="text-lg font-bold text-white mt-1">
                            {formatCurrency(currentResult.finalBalance1)}
                        </div>
                    </Card>
                    <Card className="bg-slate-900 border-blue-900/50 p-4 flex flex-col justify-between h-full">
                        <p className="text-blue-400 text-[10px] font-medium uppercase">Akaun Sejahtera (15%)</p>
                        <div className="text-lg font-bold text-white mt-1">
                            {formatCurrency(currentResult.finalBalance2)}
                        </div>
                    </Card>
                    <Card className="bg-slate-900 border-amber-900/50 p-4 flex flex-col justify-between h-full">
                        <p className="text-amber-400 text-[10px] font-medium uppercase">Akaun Fleksibel (10%)</p>
                        <div className="text-lg font-bold text-white mt-1">
                            {formatCurrency(currentResult.finalBalance3)}
                        </div>
                    </Card>
                </div>
            </div>

            {/* Strategy Suggestions (Right - 2 Cols) */}
            <div className="lg:col-span-2 space-y-3">
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Levers to Close Gap</p>
                <div className="grid grid-cols-2 gap-3">
                    <Card className="bg-slate-900 border-slate-800 p-4 flex flex-col">
                        <div className="flex items-center gap-2 mb-1">
                            <TrendingUp className="w-3 h-3 text-amber-400" />
                            <p className="text-amber-400 text-[10px] font-medium uppercase">Career Growth</p>
                        </div>
                        <div>
                            <div className="text-lg font-bold text-white">
                                {(requiredIncrement * 100).toFixed(1)}% <span className="text-xs font-normal text-slate-500">/yr</span>
                            </div>
                            <p className="text-[10px] text-slate-500 mt-0.5 opacity-60">Required Increment</p>
                        </div>
                    </Card>

                    <Card className="bg-slate-900 border-slate-800 p-4 flex flex-col">
                        <div className="flex items-center gap-2 mb-1">
                            <PiggyBank className="w-3 h-3 text-blue-400" />
                            <p className="text-blue-400 text-[10px] font-medium uppercase">Self Contribution</p>
                        </div>
                        <div>
                            <div className="text-lg font-bold text-white">
                                {formatCurrency(requiredSelfContrib)}<span className="text-xs font-normal text-slate-500">/mo</span>
                            </div>
                            <p className="text-[10px] text-slate-500 mt-0.5 opacity-60">Required Top-up</p>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
