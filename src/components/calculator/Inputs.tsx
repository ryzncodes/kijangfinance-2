import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { ProjectionInput } from "@/lib/calculator";

interface InputsProps {
    input: ProjectionInput;
    onChange: (newInput: ProjectionInput) => void;
}

export function Inputs({ input, onChange }: InputsProps) {
    const handleChange = (key: keyof ProjectionInput, value: number) => {
        let updates: Partial<ProjectionInput> = { [key]: value };

        // Auto-update employer rate if salary changes
        if (key === 'currentSalary') {
            const newRate = value <= 5000 ? 0.13 : 0.12;
            updates = { ...updates, employerContributionRate: newRate };
        }

        onChange({ ...input, ...updates });
    };

    return (
        <div className="space-y-6">
            <Card className="bg-slate-900 border-slate-800">
                <CardContent className="pt-6 space-y-4">
                    {/* Current Status Section */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label className="text-slate-300">Current Age</Label>
                            <Input
                                type="number"
                                value={input.currentAge}
                                onChange={(e) => handleChange('currentAge', Number(e.target.value))}
                                className="bg-slate-950 border-slate-800 text-white"
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-slate-300">Current Salary (RM)</Label>
                            <Input
                                type="number"
                                value={input.currentSalary}
                                onChange={(e) => handleChange('currentSalary', Number(e.target.value))}
                                className="bg-slate-950 border-slate-800 text-white"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="text-slate-300">Current EPF Balance (RM)</Label>
                        <Input
                            type="number"
                            value={input.currentBalance}
                            onChange={(e) => handleChange('currentBalance', Number(e.target.value))}
                            className="bg-slate-950 border-slate-800 text-emerald-400 font-semibold"
                        />
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
                <CardContent className="pt-6 space-y-6">
                    {/* Growth Factors */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <Label className="text-slate-300">Employer Contribution</Label>
                            <span className="text-sm text-emerald-400">{(input.employerContributionRate * 100).toFixed(0)}% (Auto)</span>
                        </div>
                        {/* Note: Employer rate is usually auto-calculated by salary, but let's just show it or allow override if we made it complex. For now, it's auto in logic. */}

                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <Label className="text-slate-300">Annual Salary Increment</Label>
                                <span className="text-emerald-400">{(input.annualSalaryIncrement * 100).toFixed(1)}%</span>
                            </div>
                            <Slider
                                value={[input.annualSalaryIncrement * 100]}
                                min={0}
                                max={15}
                                step={0.5}
                                onValueChange={(vals) => handleChange('annualSalaryIncrement', vals[0] / 100)}
                                className="py-2"
                            />
                        </div>

                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <Label className="text-slate-300">Dividend Rate (Est.)</Label>
                                <span className="text-emerald-400">{(input.annualDividend * 100).toFixed(1)}%</span>
                            </div>
                            <Slider
                                value={[input.annualDividend * 100]}
                                min={3}
                                max={8}
                                step={0.1}
                                onValueChange={(vals) => handleChange('annualDividend', vals[0] / 100)}
                                className="py-2"
                            />
                        </div>

                        <div className="space-y-3 pt-2 border-t border-slate-800">
                            <div className="flex justify-between text-sm items-center">
                                <Label className="text-amber-400">Monthly Self Contribution (Add-on)</Label>
                                <span className="text-amber-400 font-bold">RM {input.monthlySelfContribution}</span>
                            </div>
                            <Slider
                                value={[input.monthlySelfContribution]}
                                min={0}
                                max={5000}
                                step={50}
                                onValueChange={(vals) => handleChange('monthlySelfContribution', vals[0])}
                                className="py-2"
                            />
                            <p className="text-xs text-slate-500">
                                Top up your savings manually to speed up growth.
                            </p>
                        </div>


                        <div className="space-y-3 pt-2 border-t border-slate-800">
                            <div className="flex justify-between text-sm items-center">
                                <Label className="text-slate-300">Salary Ceiling (Cap)</Label>
                                <span className="text-emerald-400 font-bold">{new Intl.NumberFormat("en-MY", { style: "currency", currency: "MYR", maximumFractionDigits: 0 }).format(input.salaryCap)}</span>
                            </div>
                            <Slider
                                value={[input.salaryCap]}
                                min={5000}
                                max={50000}
                                step={1000}
                                onValueChange={(vals) => handleChange('salaryCap', vals[0])}
                                className="py-2"
                            />
                            <p className="text-xs text-slate-500">
                                Maximum salary you expect to reach in your career.
                            </p>
                        </div>

                        <div className="space-y-2 pt-2 border-t border-slate-800">
                            <Label className="text-slate-300">Target Goal (RM)</Label>
                            <Input
                                type="number"
                                value={input.targetAmount}
                                onChange={(e) => handleChange('targetAmount', Number(e.target.value))}
                                className="bg-slate-950 border-slate-800 text-amber-400 font-bold"
                            />
                        </div>

                    </div>
                </CardContent>
            </Card>

            <div className="text-xs text-slate-500 text-center">
                Assumes 11% Employee Contribution. Employer rate is auto–calculated (12%/13%).
            </div>
        </div>
    );
}
