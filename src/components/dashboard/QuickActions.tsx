import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, ArrowDownLeft, CreditCard, PiggyBank } from "lucide-react";

const QuickActions = () => {
  return (
    <Card className="p-6">
      <h3 className="text-xl font-semibold mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          className="h-16 flex flex-col gap-2 hover:bg-finance-success-light hover:border-finance-success transition-all"
        >
          <ArrowUpRight className="h-5 w-5 text-finance-success" />
          <span className="text-sm">Send Money</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="h-16 flex flex-col gap-2 hover:bg-finance-primary-light hover:border-finance-primary transition-all"
        >
          <ArrowDownLeft className="h-5 w-5 text-finance-primary" />
          <span className="text-sm">Request</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="h-16 flex flex-col gap-2 hover:bg-finance-warning-light hover:border-finance-warning transition-all"
        >
          <CreditCard className="h-5 w-5 text-finance-warning" />
          <span className="text-sm">Pay Bills</span>
        </Button>
        
        <Button 
          variant="outline" 
          className="h-16 flex flex-col gap-2 hover:bg-finance-success-light hover:border-finance-success transition-all"
        >
          <PiggyBank className="h-5 w-5 text-finance-success" />
          <span className="text-sm">Save</span>
        </Button>
      </div>
    </Card>
  );
};

export default QuickActions;