import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TransactionCard from "./TransactionCard";
import { ArrowRight } from "lucide-react";

const mockTransactions = [
  {
    id: "1",
    title: "Salary Deposit",
    category: "Income",
    amount: 5240.00,
    date: "Today",
    type: "income" as const
  },
  {
    id: "2",
    title: "Grocery Shopping",
    category: "Food",
    amount: 127.45,
    date: "Yesterday",
    type: "expense" as const
  },
  {
    id: "3",
    title: "Netflix Subscription",
    category: "Entertainment",
    amount: 15.99,
    date: "Dec 1",
    type: "expense" as const
  },
  {
    id: "4",
    title: "Freelance Project",
    category: "Income",
    amount: 850.00,
    date: "Nov 30",
    type: "income" as const
  },
  {
    id: "5",
    title: "Coffee Shop",
    category: "Food",
    amount: 4.50,
    date: "Nov 29",
    type: "expense" as const
  }
];

const RecentTransactions = () => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold">Recent Transactions</h3>
        <Button variant="ghost" size="sm" className="gap-2 text-finance-primary">
          View All
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
      
      <div className="space-y-4">
        {mockTransactions.map((transaction) => (
          <TransactionCard key={transaction.id} transaction={transaction} />
        ))}
      </div>
    </Card>
  );
};

export default RecentTransactions;