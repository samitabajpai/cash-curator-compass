import FinanceHero from "@/components/dashboard/FinanceHero";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import SpendingChart from "@/components/dashboard/SpendingChart";
import SavingsGoals from "@/components/dashboard/SavingsGoals";
import QuickActions from "@/components/dashboard/QuickActions";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation Bar */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-finance rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">F</span>
              </div>
              <h1 className="text-xl font-bold text-finance-primary">FinanceApp</h1>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">December 2024</span>
              <div className="w-8 h-8 bg-finance-primary rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">S</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="mb-8 animate-fade-up">
          <FinanceHero />
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
              <RecentTransactions />
            </div>
            <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
              <SpendingChart />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <QuickActions />
            </div>
            <div className="animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <SavingsGoals />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
