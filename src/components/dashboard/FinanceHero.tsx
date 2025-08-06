import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, DollarSign, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import financeHeroImage from "@/assets/finance-hero.jpg";

const FinanceHero = () => {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="relative overflow-hidden bg-gradient-finance rounded-xl p-8 text-white">
      {/* Background Image */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(${financeHeroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Samita</h1>
            <p className="text-white/80">Here's your financial overview</p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowBalance(!showBalance)}
            className="text-white hover:bg-white/10"
          >
            {showBalance ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="bg-white/10 border-white/20 text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm mb-1">Total Balance</p>
                <p className="text-2xl font-bold">
                  {showBalance ? "$24,847.32" : "••••••"}
                </p>
              </div>
              <DollarSign className="h-8 w-8 text-white/60" />
            </div>
          </Card>

          <Card className="bg-white/10 border-white/20 text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm mb-1">Monthly Income</p>
                <p className="text-2xl font-bold text-finance-success">
                  {showBalance ? "+$5,240.00" : "••••••"}
                </p>
              </div>
              <TrendingUp className="h-8 w-8 text-finance-success" />
            </div>
          </Card>

          <Card className="bg-white/10 border-white/20 text-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm mb-1">Monthly Spending</p>
                <p className="text-2xl font-bold">
                  {showBalance ? "$3,180.45" : "••••••"}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <span className="text-sm font-bold">$</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FinanceHero;