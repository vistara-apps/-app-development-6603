import React, { useState } from 'react';
import { Search, Filter, Calendar, DollarSign, Clock, ExternalLink } from 'lucide-react';

const SessionHistory = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock session data
  const sessions = [
    {
      id: 'sess_001',
      timestamp: new Date('2024-01-15T10:30:00'),
      duration: 45,
      cost: 0.0034,
      status: 'completed',
      messages: 3,
      txHash: '0x1234...5678'
    },
    {
      id: 'sess_002',
      timestamp: new Date('2024-01-15T09:15:00'),
      duration: 62,
      cost: 0.0051,
      status: 'completed',
      messages: 5,
      txHash: '0x2345...6789'
    },
    {
      id: 'sess_003',
      timestamp: new Date('2024-01-15T08:45:00'),
      duration: 28,
      cost: 0.0023,
      status: 'completed',
      messages: 2,
      txHash: '0x3456...7890'
    },
    {
      id: 'sess_004',
      timestamp: new Date('2024-01-14T16:20:00'),
      duration: 89,
      cost: 0.0067,
      status: 'completed',
      messages: 7,
      txHash: '0x4567...8901'
    },
    {
      id: 'sess_005',
      timestamp: new Date('2024-01-14T14:10:00'),
      duration: 0,
      cost: 0,
      status: 'failed',
      messages: 0,
      txHash: null
    }
  ];

  const filteredSessions = sessions.filter(session => {
    const matchesSearch = session.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || session.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-lg">
      {/* Header and Filters */}
      <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-md md:space-y-0">
          <h2 className="text-xl font-bold text-text-primary">Session History</h2>
          
          <div className="flex flex-col sm:flex-row space-y-md sm:space-y-0 sm:space-x-md">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-secondary" />
              <input
                type="text"
                placeholder="Search sessions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-bg border border-surface rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:border-primary"
              />
            </div>

            {/* Filter */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 bg-bg border border-surface rounded-lg text-text-primary focus:outline-none focus:border-primary"
            >
              <option value="all">All Status</option>
              <option value="completed">Completed</option>
              <option value="failed">Failed</option>
            </select>
          </div>
        </div>
      </div>

      {/* Sessions Table */}
      <div className="bg-surface/50 backdrop-blur-sm rounded-lg shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-bg/50">
              <tr>
                <th className="text-left py-md px-lg text-text-secondary text-sm font-medium">Session ID</th>
                <th className="text-left py-md px-lg text-text-secondary text-sm font-medium">Date & Time</th>
                <th className="text-left py-md px-lg text-text-secondary text-sm font-medium">Duration</th>
                <th className="text-left py-md px-lg text-text-secondary text-sm font-medium">Messages</th>
                <th className="text-left py-md px-lg text-text-secondary text-sm font-medium">Cost</th>
                <th className="text-left py-md px-lg text-text-secondary text-sm font-medium">Status</th>
                <th className="text-left py-md px-lg text-text-secondary text-sm font-medium">Transaction</th>
              </tr>
            </thead>
            <tbody>
              {filteredSessions.map((session, index) => (
                <tr key={session.id} className={`border-t border-surface/30 ${index % 2 === 0 ? 'bg-bg/20' : ''}`}>
                  <td className="py-md px-lg">
                    <span className="font-mono text-sm text-text-primary">{session.id}</span>
                  </td>
                  <td className="py-md px-lg">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-text-secondary" />
                      <span className="text-text-primary text-sm">{formatDate(session.timestamp)}</span>
                    </div>
                  </td>
                  <td className="py-md px-lg">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-text-secondary" />
                      <span className="text-text-primary text-sm">{session.duration}s</span>
                    </div>
                  </td>
                  <td className="py-md px-lg">
                    <span className="text-text-primary text-sm">{session.messages}</span>
                  </td>
                  <td className="py-md px-lg">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-accent" />
                      <span className="text-accent font-semibold text-sm">${session.cost.toFixed(6)}</span>
                    </div>
                  </td>
                  <td className="py-md px-lg">
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                      session.status === 'completed'
                        ? 'bg-green-500/20 text-green-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {session.status}
                    </span>
                  </td>
                  <td className="py-md px-lg">
                    {session.txHash ? (
                      <button className="flex items-center space-x-1 text-primary hover:text-primary/80 transition-colors">
                        <span className="font-mono text-sm">{session.txHash.slice(0, 10)}...</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    ) : (
                      <span className="text-text-secondary text-sm">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredSessions.length === 0 && (
          <div className="text-center py-xl">
            <p className="text-text-secondary">No sessions found matching your criteria.</p>
          </div>
        )}
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card text-center">
          <p className="text-2xl font-bold text-text-primary">{sessions.length}</p>
          <p className="text-text-secondary text-sm">Total Sessions</p>
        </div>
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card text-center">
          <p className="text-2xl font-bold text-accent">
            ${sessions.reduce((sum, s) => sum + s.cost, 0).toFixed(6)}
          </p>
          <p className="text-text-secondary text-sm">Total Spent</p>
        </div>
        <div className="bg-surface/50 backdrop-blur-sm rounded-lg p-lg shadow-card text-center">
          <p className="text-2xl font-bold text-primary">
            {Math.round(sessions.reduce((sum, s) => sum + s.duration, 0) / sessions.length)}s
          </p>
          <p className="text-text-secondary text-sm">Avg Duration</p>
        </div>
      </div>
    </div>
  );
};

export default SessionHistory;