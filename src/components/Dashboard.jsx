import React from 'react';
import { TrendingUp, DollarSign, Clock, Mic } from 'lucide-react';

const Dashboard = () => {
  // Mock data for dashboard
  const stats = {
    totalSessions: 142,
    totalSpent: 0.847,
    avgSessionLength: 45,
    successRate: 98.5
  };

  const recentActivity = [
    { id: 1, type: 'session', time: '2 min ago', cost: 0.003 },
    { id: 2, type: 'session', time: '15 min ago', cost: 0.005 },
    { id: 3, type: 'session', time: '1 hour ago', cost: 0.002 },
    { id: 4, type: 'session', time: '3 hours ago', cost: 0.004 },
  ];

  const usageData = Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    sessions: Math.floor(Math.random() * 10) + 1,
    cost: (Math.random() * 0.05).toFixed(4)
  }));

  return (
    <div className="space-y-lg">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Sessions</p>
              <p className="text-2xl font-bold text-text-primary">{stats.totalSessions}</p>
            </div>
            <div className="bg-primary/20 p-sm rounded-lg">
              <Mic className="w-6 h-6 text-primary" />
            </div>
          </div>
        </div>

        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Spent</p>
              <p className="text-2xl font-bold text-text-primary">${stats.totalSpent}</p>
            </div>
            <div className="bg-accent/20 p-sm rounded-lg">
              <DollarSign className="w-6 h-6 text-accent" />
            </div>
          </div>
        </div>

        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg Session</p>
              <p className="text-2xl font-bold text-text-primary">{stats.avgSessionLength}s</p>
            </div>
            <div className="bg-yellow-500/20 p-sm rounded-lg">
              <Clock className="w-6 h-6 text-yellow-500" />
            </div>
          </div>
        </div>

        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Success Rate</p>
              <p className="text-2xl font-bold text-text-primary">{stats.successRate}%</p>
            </div>
            <div className="bg-green-500/20 p-sm rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Usage Chart */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <h3 className="text-lg font-semibold mb-lg text-text-primary">30-Day Usage</h3>
          <div className="h-64 flex items-end space-x-1">
            {usageData.slice(-14).map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-gradient-to-t from-primary to-accent rounded-t-sm transition-all duration-300 hover:opacity-80"
                  style={{ height: `${(day.sessions / 10) * 100}%`, minHeight: '2px' }}
                ></div>
                <span className="text-xs text-text-secondary mt-1">{day.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
          <h3 className="text-lg font-semibold mb-lg text-text-primary">Recent Activity</h3>
          <div className="space-y-md">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-center justify-between p-md bg-bg/30 rounded-lg">
                <div className="flex items-center space-x-md">
                  <div className="bg-primary/20 p-2 rounded-lg">
                    <Mic className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="text-text-primary text-sm font-medium">Voice Session</p>
                    <p className="text-text-secondary text-xs">{activity.time}</p>
                  </div>
                </div>
                <span className="text-accent font-semibold">${activity.cost.toFixed(6)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Summary */}
      <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
        <h3 className="text-lg font-semibold mb-lg text-text-primary">Payment Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          <div className="text-center">
            <p className="text-2xl font-bold text-accent">$0.847</p>
            <p className="text-text-secondary text-sm">Total Spent (USDC)</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-primary">$0.006</p>
            <p className="text-text-secondary text-sm">Average per Session</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-yellow-500">$0.142</p>
            <p className="text-text-secondary text-sm">This Month</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;