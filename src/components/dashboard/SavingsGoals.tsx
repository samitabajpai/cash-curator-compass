import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Plus, Target } from "lucide-react";

interface SavingsGoal {
  id: string;
  name: string;
  currentAmount: number;
  targetAmount: number;
  percentage: number;
}

const savingsGoals: SavingsGoal[] = [
  {
    id: "1",
    name: "Emergency Fund",
    currentAmount: 8500,
    targetAmount: 15000,
    percentage: 57
  },
  {
    id: "2",
    name: "Vacation",
    currentAmount: 2300,
    targetAmount: 5000,
    percentage: 46
  },
  {
    id: "3",
    name: "New Car",
    currentAmount: 12000,
    targetAmount: 25000,
    percentage: 48
  }
];

const SavingsGoals = () => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold flex items-center gap-2">
          <Target className="h-5 w-5 text-finance-primary" />
          Savings Goals
        </h3>
        <Button size="sm" variant="outline" className="gap-2">
          <Plus className="h-4 w-4" />
          Add Goal
        </Button>
      </div>
      
      <div className="space-y-6">
        {savingsGoals.map((goal) => (
          <div key={goal.id} className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium">{goal.name}</h4>
              <span className="text-sm text-muted-foreground">
                {goal.percentage}%
              </span>
            </div>
            
            <Progress 
              value={goal.percentage} 
              className="h-3"
            />
            
            <div className="flex items-center justify-between text-sm">
              <span className="text-finance-success font-medium">
                ${goal.currentAmount.toLocaleString()}
              </span>
              <span className="text-muted-foreground">
                of ${goal.targetAmount.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-finance-primary-light rounded-lg">
        <p className="text-sm text-finance-primary font-medium">
          You're saving $1,240 per month on average. Great job! 🎉
        </p>
      </div>
    </Card>
  );
};

export default SavingsGoals;