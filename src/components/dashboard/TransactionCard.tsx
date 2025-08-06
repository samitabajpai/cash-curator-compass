import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  type: 'income' | 'expense';
}

interface TransactionCardProps {
  transaction: Transaction;
}

const TransactionCard = ({ transaction }: TransactionCardProps) => {
  const isIncome = transaction.type === 'income';
  
  return (
    <Card className="p-4 hover:shadow-finance-card transition-all duration-300 border-l-4" 
          style={{ borderLeftColor: isIncome ? 'hsl(var(--finance-success))' : 'hsl(var(--finance-primary))' }}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h3 className="font-semibold text-foreground">{transaction.title}</h3>
          <div className="flex items-center gap-2 mt-1">
            <Badge 
              variant="secondary" 
              className={`text-xs ${isIncome ? 'bg-finance-success-light text-finance-success' : 'bg-finance-primary-light text-finance-primary'}`}
            >
              {transaction.category}
            </Badge>
            <span className="text-muted-foreground text-sm">{transaction.date}</span>
          </div>
        </div>
        <div className="text-right">
          <p className={`font-bold text-lg ${isIncome ? 'text-finance-success' : 'text-foreground'}`}>
            {isIncome ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default TransactionCard;