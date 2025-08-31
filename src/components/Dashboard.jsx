import React from 'react';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, DollarSign, Mic, Users } from 'lucide-react';

const usageData = [
  { name: 'Mon', sessions: 12, cost: 0.024 },
  { name: 'Tue', sessions: 19, cost: 0.038 },
  { name: 'Wed', sessions: 8, cost: 0.016 },
  { name: 'Thu', sessions: 15, cost: 0.030 },
  { name: 'Fri', sessions: 22, cost: 0.044 },
  { name: 'Sat', sessions: 18, cost: 0.036 },
  { name: 'Sun', sessions: 25, cost: 0.050 },
];

const audioLevels = Array.from({ length: 20 }, (_, i) => ({
  time: i,
  level: Math.random() * 100
}));

export function Dashboard() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Stats Cards */}
      <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center">
              <Mic className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Sessions Today</p>
              <p className="text-xl font-semibold">25</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Total Spent</p>
              <p className="text-xl font-semibold">$0.238</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-400/20 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Avg Quality</p>
              <p className="text-xl font-semibold">94%</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-lg p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <p className="text-text-secondary text-sm">Active Users</p>
              <p className="text-xl font-semibold">1.2k</p>
            </div>
          </div>
        </div>
      </div>

      {/* Usage Chart */}
      <div className="lg:col-span-2 glass rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Weekly Usage</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={usageData}>
            <XAxis dataKey="name" />
            <YAxis />
            <Bar dataKey="sessions" fill="hsl(170, 70%, 50%)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Audio Visualization */}
      <div className="glass rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Live Audio</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={audioLevels}>
            <Line 
              type="monotone" 
              dataKey="level" 
              stroke="hsl(170, 70%, 50%)" 
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Recent Transactions */}
      <div className="lg:col-span-3 glass rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
        <div className="space-y-3">
          {[
            { id: '1', amount: '0.002', status: 'success', time: '2 min ago' },
            { id: '2', amount: '0.001', status: 'success', time: '5 min ago' },
            { id: '3', amount: '0.003', status: 'pending', time: '8 min ago' },
          ].map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${
                  tx.status === 'success' ? 'bg-green-400' : 
                  tx.status === 'pending' ? 'bg-yellow-400' : 'bg-red-400'
                }`} />
                <span className="font-mono text-sm">{tx.amount} USDC</span>
              </div>
              <span className="text-text-secondary text-sm">{tx.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}