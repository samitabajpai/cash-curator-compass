import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface SpendingCategory {
  name: string;
  amount: number;
  percentage: number;
  color: string;
}

const spendingData: SpendingCategory[] = [
  { name: "Groceries", amount: 680, percentage: 25, color: "bg-finance-primary" },
  { name: "Transportation", amount: 420, percentage: 18, color: "bg-finance-success" },
  { name: "Entertainment", amount: 340, percentage: 15, color: "bg-finance-warning" },
  { name: "Utilities", amount: 280, percentage: 12, color: "bg-finance-danger" },
  { name: "Other", amount: 680, percentage: 30, color: "bg-muted" },
];

const SpendingChart = () => {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold mb-6">Spending Breakdown</h3>
      <div className="space-y-4">
        {spendingData.map((category) => (
          <div key={category.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${category.color}`} />
                <span className="font-medium">{category.name}</span>
              </div>
              <div className="text-right">
                <span className="font-semibold">${category.amount}</span>
                <span className="text-muted-foreground text-sm ml-2">
                  {category.percentage}%
                </span>
              </div>
            </div>
            <Progress value={category.percentage} className="h-2" />
          </div>
        ))}
      </div>
    </Card>
  );
};

export default SpendingChart;