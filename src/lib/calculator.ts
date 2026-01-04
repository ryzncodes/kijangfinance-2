export type ProjectionInput = {
    currentAge: number;
    retirementAge: number;
    currentBalance: number;
    currentSalary: number; // Monthly
    employeeContributionRate: number; // 0.11
    employerContributionRate: number; // calculated dynamically vs fixed? Let's allow override but default to auto
    annualDividend: number; // 0.055
    annualSalaryIncrement: number; // 0.03
    monthlySelfContribution: number;
    targetAmount: number; // e.g., 1,000,000
    salaryCap: number; // Max salary ceiling
};

export type YearRecord = {
    age: number;
    year: number;
    openingBalance: number;
    salary: number; // Monthly salary this year
    totalContribution: number;
    dividend: number;
    closingBalance: number;
    isMilestone: boolean;
    balance1: number; // Akaun Persaraan
    balance2: number; // Akaun Sejahtera
    balance3: number; // Akaun Fleksibel
};

export type ProjectionResult = {
    records: YearRecord[];
    finalBalance: number;
    finalBalance1: number;
    finalBalance2: number;
    finalBalance3: number;
    achievedGoal: boolean;
    ageHitGoal?: number;
};

const START_YEAR = new Date().getFullYear();

export function calculateEPFProjection(input: ProjectionInput): ProjectionResult {
    const {
        currentAge,
        retirementAge,
        currentBalance,
        currentSalary,
        employeeContributionRate,
        annualDividend,
        annualSalaryIncrement,
        monthlySelfContribution,
        targetAmount,
        salaryCap,
    } = input;

    // Use specific balances for calculation
    // Assumption: Current Balance is split 70% Acct 1, 30% Acct 2, 0% Acct 3 (Historical approx)
    let balance1 = currentBalance * 0.70;
    let balance2 = currentBalance * 0.30;
    let balance3 = 0;

    let salary = currentSalary;
    const records: YearRecord[] = [];
    let achievedGoal = false;
    let ageHitGoal: number | undefined;

    for (let age = currentAge; age < retirementAge; age++) {
        const yearIndex = age - currentAge;
        const currentYear = START_YEAR + yearIndex;
        const openingBalance = balance1 + balance2 + balance3;

        // Calculate Contributions for the year (12 months)
        // Employer rate logic: 13% if salary <= 5000, 12% if > 5000 (standard rule)
        // You can make this stricter if needed, but this is the general rule.
        const employerRate = salary <= 5000 ? 0.13 : 0.12;

        // Monthly Total
        const monthlyEmployee = salary * employeeContributionRate;
        const monthlyEmployer = salary * employerRate;
        const monthlyTotal = monthlyEmployee + monthlyEmployer + monthlySelfContribution;

        const annualContribution = monthlyTotal * 12;

        // Split Contributions (New Structure 2024: 75/15/10)
        const contrib1 = annualContribution * 0.75;
        const contrib2 = annualContribution * 0.15;
        const contrib3 = annualContribution * 0.10;

        // Dividend Calculation per account
        // Assuming dividend rate is same for all
        const dividend1 = (balance1 * annualDividend) + (contrib1 * (annualDividend / 2));
        const dividend2 = (balance2 * annualDividend) + (contrib2 * (annualDividend / 2));
        const dividend3 = (balance3 * annualDividend) + (contrib3 * (annualDividend / 2));
        const totalDividend = dividend1 + dividend2 + dividend3;

        // Closing Balances
        const close1 = balance1 + contrib1 + dividend1;
        const close2 = balance2 + contrib2 + dividend2;
        const close3 = balance3 + contrib3 + dividend3;
        const totalClosing = close1 + close2 + close3;

        records.push({
            age,
            year: currentYear,
            openingBalance: balance1 + balance2 + balance3,
            salary,
            totalContribution: annualContribution,
            dividend: totalDividend,
            closingBalance: totalClosing,
            isMilestone: age % 5 === 0,
            balance1: close1,
            balance2: close2,
            balance3: close3,
        });

        if (!achievedGoal && totalClosing >= targetAmount) {
            achievedGoal = true;
            ageHitGoal = age;
        }

        // Prepare for next year
        balance1 = close1;
        balance2 = close2;
        balance3 = close3;
        salary = Math.min(salary * (1 + annualSalaryIncrement), salaryCap);
    }

    return {
        records,
        finalBalance: balance1 + balance2 + balance3,
        finalBalance1: balance1,
        finalBalance2: balance2,
        finalBalance3: balance3,
        achievedGoal,
        ageHitGoal,
    };
}

// "Solver" Function: Find the required Annual Salary Increment to hit 1 Million
export function solveRequiredSalaryIncrement(input: ProjectionInput): number {
    // Binary search for the increment rate between 0% and 50%
    let low = 0;
    let high = 0.50;
    let iterations = 20; // precision
    let bestRate = 0;

    while (iterations > 0) {
        const mid = (low + high) / 2;
        const result = calculateEPFProjection({ ...input, annualSalaryIncrement: mid });

        if (result.finalBalance >= input.targetAmount) {
            bestRate = mid;
            high = mid; // Try closer
        } else {
            low = mid;
        }
        iterations--;
    }
    return bestRate;
}

// "Solver" Function: Find the required Monthly Self Contribution to hit 1 Million
export function solveRequiredSelfContribution(input: ProjectionInput): number {
    // Binary search for the contribution amount between 0 and 10000
    let low = 0;
    let high = 10000;
    let iterations = 20;
    let bestVal = 0;

    while (iterations > 0) {
        const mid = (low + high) / 2;
        const result = calculateEPFProjection({ ...input, monthlySelfContribution: mid });

        if (result.finalBalance >= input.targetAmount) {
            bestVal = mid;
            high = mid;
        } else {
            low = mid;
        }
        iterations--;
    }
    return bestVal;
}
