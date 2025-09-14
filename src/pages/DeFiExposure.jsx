import React, { useState } from 'react';
import {
  BarChart3,
  AlertTriangle,
  TrendingUp,
  Shield,
  DollarSign,
  Activity,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  TreeMap,
} from 'recharts';
import { mockDeFiData } from '../data/mockData';

function DeFiExposure() {
  const [selectedProtocol, setSelectedProtocol] = useState('all');
  const [riskLevel, setRiskLevel] = useState('all');
  const [data] = useState(mockDeFiData);

  const RiskCard = ({ risk }) => {
    const getRiskColor = (level) => {
      switch (level) {
        case 'high': return 'bg-red-100 text-red-600 border-red-200';
        case 'medium': return 'bg-yellow-100 text-yellow-600 border-yellow-200';
        case 'low': return 'bg-green-100 text-green-600 border-green-200';
        default: return 'bg-gray-100 text-gray-600 border-gray-200';
      }
    };

    return (
      <div className={`p-4 rounded-lg border ${getRiskColor(risk.level)}`}>
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="h-4 w-4" />
            <span className="font-medium text-sm">{risk.type}</span>
          </div>
          <span className="text-xs font-medium uppercase">{risk.level} Risk</span>
        </div>
        <p className="text-sm">{risk.description}</p>
        <p className="text-xs mt-1 opacity-75">Exposure: {risk.exposure}</p>
      </div>
    );
  };

  const ProtocolCard = ({ protocol, index }) => (
    <div
      className="bg-surface rounded-lg p-6 shadow-card border border-gray-200 animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-white font-bold text-sm">{protocol.name.slice(0, 2)}</span>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900">{protocol.name}</h4>
            <p className="text-sm text-gray-500">{protocol.category}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">{protocol.totalValue}</p>
          <p className="text-sm text-gray-500">{protocol.percentage}% of portfolio</p>
        </div>
      </div>

      <div className="space-y-3">
        {protocol.positions.map((position, idx) => (
          <div key={idx} className="flex items-center justify-between py-2 border-t border-gray-100">
            <div>
              <p className="text-sm font-medium text-gray-900">{position.asset}</p>
              <p className="text-xs text-gray-500">{position.type}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium">{position.amount}</p>
              <p className="text-xs text-gray-500">{position.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">APY: {protocol.apy}</span>
          <span className="text-gray-600">Risk Score: {protocol.riskScore}/10</span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">DeFi Exposure Dashboard</h1>
        <p className="text-gray-600">
          Monitor your holdings across DeFi protocols and identify concentration risks.
        </p>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-primary" />
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Total DeFi Value</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{data.summary.totalValue}</p>
          <p className="text-sm text-gray-500 mt-2">{data.summary.totalValueChange} from last month</p>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="h-10 w-10 rounded-lg bg-accent-100 flex items-center justify-center">
              <BarChart3 className="h-5 w-5 text-accent" />
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Active Protocols</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{data.summary.activeProtocols}</p>
          <p className="text-sm text-gray-500 mt-2">Across {data.summary.chains} chains</p>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="h-10 w-10 rounded-lg bg-green-100 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Avg APY</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{data.summary.avgAPY}</p>
          <p className="text-sm text-gray-500 mt-2">Weighted by position size</p>
        </div>

        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="h-10 w-10 rounded-lg bg-yellow-100 flex items-center justify-center">
              <Shield className="h-5 w-5 text-yellow-600" />
            </div>
          </div>
          <h3 className="text-sm font-medium text-gray-600">Risk Score</h3>
          <p className="text-2xl font-bold text-gray-900 mt-1">{data.summary.overallRisk}/10</p>
          <p className="text-sm text-gray-500 mt-2">Portfolio weighted</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Protocol Distribution */}
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Protocol Distribution</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data.protocolDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {data.protocolDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk vs Reward */}
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk vs Reward</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.riskReward}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="protocol" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Bar dataKey="apy" fill="#10B981" name="APY %" />
                <Bar dataKey="risk" fill="#F59E0B" name="Risk Score" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Risk Analysis */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200 mb-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Risk Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.riskAnalysis.map((risk, index) => (
            <RiskCard key={index} risk={risk} />
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <Activity className="h-4 w-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>
          
          <select
            value={selectedProtocol}
            onChange={(e) => setSelectedProtocol(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="all">All Protocols</option>
            <option value="lending">Lending</option>
            <option value="dex">DEX</option>
            <option value="yield">Yield Farming</option>
            <option value="staking">Staking</option>
          </select>
          
          <select
            value={riskLevel}
            onChange={(e) => setRiskLevel(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="all">All Risk Levels</option>
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
          </select>
        </div>
      </div>

      {/* Protocol Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {data.protocols
          .filter(protocol => {
            if (selectedProtocol !== 'all' && protocol.category.toLowerCase() !== selectedProtocol) return false;
            if (riskLevel !== 'all') {
              const risk = protocol.riskScore <= 3 ? 'low' : protocol.riskScore <= 6 ? 'medium' : 'high';
              if (risk !== riskLevel) return false;
            }
            return true;
          })
          .map((protocol, index) => (
            <ProtocolCard key={index} protocol={protocol} index={index} />
          ))}
      </div>
    </div>
  );
}

export default DeFiExposure;