"use client";

import {
    Area,
    ComposedChart,
    Line,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
    ReferenceLine,
} from "recharts";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProjectionResult } from "@/lib/calculator";

interface ResultsProps {
    result: ProjectionResult;
    targetAmount: number;
}

export function Results({ result, targetAmount }: ResultsProps) {
    const data = result.records;

    // Format large numbers for Axis
    const formatYAxis = (value: number) => {
        if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
        if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
        return value.toString();
    };

    return (
        <div className="h-full flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-none">
                <Card className="bg-slate-900 border-slate-800 p-4 flex items-center justify-between">
                    <p className="text-slate-400 text-sm font-medium">Final Balance</p>
                    <div className="text-xl font-bold text-emerald-400">
                        {formatCurrency(result.finalBalance)}
                    </div>
                </Card>

                <Card className="bg-slate-900 border-slate-800 p-4 flex items-center justify-between">
                    <p className="text-slate-400 text-sm font-medium">Goal Status</p>
                    <div className="flex items-center gap-2">
                        {result.achievedGoal && (
                            <span className="text-xs text-slate-500 hidden xl:inline">
                                (Age {result.ageHitGoal})
                            </span>
                        )}
                        <div className={`text-xl font-bold ${result.achievedGoal ? 'text-amber-400' : 'text-slate-200'}`}>
                            {result.achievedGoal ? "Achieved \u2713" : "Shortfall"}
                        </div>
                    </div>
                </Card>

                <Card className="bg-slate-900 border-slate-800 p-4 flex items-center justify-between">
                    <p className="text-slate-400 text-sm font-medium">Total Contributed</p>
                    <div className="text-xl font-bold text-blue-400">
                        {formatCurrency(result.records.reduce((acc, r) => acc + r.totalContribution, 0))}
                    </div>
                </Card>
            </div>

            <Card className="bg-slate-900 border-slate-800 pt-6 min-h-[400px] lg:min-h-0 lg:flex-1 flex flex-col overflow-hidden">
                <CardContent className="flex-1 min-h-0 p-0 sm:p-6 sm:pt-0">
                    <Tabs defaultValue="overview" className="w-full h-full flex flex-col">
                        <div className="flex justify-between items-center mb-4 flex-none px-6 sm:px-0">
                            <h3 className="text-sm font-medium text-slate-400">Projection Analysis</h3>
                            <TabsList className="grid w-[200px] grid-cols-2 bg-slate-950">
                                <TabsTrigger value="overview">Overview</TabsTrigger>
                                <TabsTrigger value="detailed">Breakdown</TabsTrigger>
                            </TabsList>
                        </div>

                        <TabsContent value="overview" className="flex-1 min-h-0 mt-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="age" stroke="#64748b" tick={{ fill: '#94a3b8' }} tickFormatter={(value) => `Age ${value}`} />
                                    <YAxis yAxisId="left" stroke="#64748b" tick={{ fill: '#94a3b8' }} tickFormatter={formatYAxis} />
                                    <YAxis yAxisId="right" orientation="right" stroke="#64748b" tick={{ fill: '#94a3b8' }} tickFormatter={(val) => `RM ${(val / 1000).toFixed(0)}k`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                                        allowEscapeViewBox={{ x: false, y: false }}
                                        formatter={(value: any, name: any) => {
                                            if (typeof value !== 'number') return value;
                                            if (name === 'salary') return [formatCurrency(value), 'Monthly Salary'];
                                            return [formatCurrency(value), 'Total EPF Balance'];
                                        }}
                                        labelFormatter={(label) => `Age ${label}`}
                                    />
                                    <ReferenceLine yAxisId="left" y={targetAmount} stroke="#f59e0b" strokeDasharray="3 3" label={{ position: 'top', value: 'Goal', fill: '#f59e0b', fontSize: 12 }} />
                                    <Area yAxisId="left" type="monotone" dataKey="closingBalance" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorBalance)" name="EPF Balance" />
                                    <Line yAxisId="right" type="monotone" dataKey="salary" stroke="#3b82f6" strokeWidth={2} dot={false} name="salary" />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </TabsContent>

                        <TabsContent value="detailed" className="flex-1 min-h-0 mt-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <ComposedChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorAcct1" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
                                        </linearGradient>
                                        <linearGradient id="colorAcct2" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                                        </linearGradient>
                                        <linearGradient id="colorAcct3" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                                            <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="age" stroke="#64748b" tick={{ fill: '#94a3b8' }} tickFormatter={(value) => `Age ${value}`} />
                                    <YAxis yAxisId="left" stroke="#64748b" tick={{ fill: '#94a3b8' }} tickFormatter={formatYAxis} />
                                    <YAxis yAxisId="right" orientation="right" stroke="#64748b" tick={{ fill: '#94a3b8' }} tickFormatter={(val) => `RM ${(val / 1000).toFixed(0)}k`} />
                                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                                        allowEscapeViewBox={{ x: false, y: false }}
                                        formatter={(value: any, name: any) => {
                                            if (typeof value !== 'number') return value;
                                            if (name === 'salary') return [formatCurrency(value), 'Monthly Salary'];

                                            const labels: Record<string, string> = {
                                                balance1: 'Akaun Persaraan (1)',
                                                balance2: 'Akaun Sejahtera (2)',
                                                balance3: 'Akaun Fleksibel (3)',
                                            };
                                            return [formatCurrency(value), labels[name as string] || name];
                                        }}
                                        labelFormatter={(label) => `Age ${label}`}
                                    />
                                    <ReferenceLine yAxisId="left" y={targetAmount} stroke="#f59e0b" strokeDasharray="3 3" label={{ position: 'top', value: 'Goal', fill: '#f59e0b', fontSize: 12 }} />

                                    <Area yAxisId="left" type="monotone" dataKey="balance1" stackId="1" stroke="#10b981" fill="url(#colorAcct1)" name="balance1" />
                                    <Area yAxisId="left" type="monotone" dataKey="balance2" stackId="1" stroke="#3b82f6" fill="url(#colorAcct2)" name="balance2" />
                                    <Area yAxisId="left" type="monotone" dataKey="balance3" stackId="1" stroke="#f59e0b" fill="url(#colorAcct3)" name="balance3" />
                                    <Line yAxisId="right" type="monotone" dataKey="salary" stroke="#3b82f6" strokeWidth={2} dot={false} name="salary" />
                                </ComposedChart>
                            </ResponsiveContainer>
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    );
}
