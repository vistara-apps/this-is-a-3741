import React, { useState } from 'react';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Zap,
  Calculator,
  BarChart3,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';
import { mockPortfolioData } from '../data/mockData';

function Portfolio() {
  const [selectedAsset, setSelectedAsset] = useState('all');
  const [data] = useState(mockPortfolioData);

  const MetricCard = ({ title, value, change, changeType, icon: Icon, description }) => (
    <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div className="h-10 w-10 rounded-lg bg-primary-100 flex items-center justify-center">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        {change && (
          <div className={`flex items-center text-sm ${
            changeType === 'positive' ? 'text-green-600' : 'text-red-600'
          }`}>
            {changeType === 'positive' ? (
              <TrendingUp className="h-4 w-4 mr-1" />
            ) : (
              <TrendingDown className="h-4 w-4 mr-1" />
            )}
            {change}
          </div>
        )}
      </div>
      <h3 className="text-sm font-medium text-gray-600">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      {description && (
        <p className="text-sm text-gray-500 mt-2">{description}</p>
      )}
    </div>
  );

  const AssetRow = ({ asset, index }) => (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
      <td className="py-3">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-xs font-bold text-white">{asset.symbol.slice(0, 2)}</span>
          </div>
          <div>
            <p className="font-medium text-gray-900">{asset.name}</p>
            <p className="text-sm text-gray-500">{asset.symbol}</p>
          </div>
        </div>
      </td>
      <td className="py-3 text-right">
        <p className="font-medium">{asset.quantity}</p>
      </td>
      <td className="py-3 text-right">
        <p className="font-medium">{asset.avgCost}</p>
      </td>
      <td className="py-3 text-right">
        <p className="font-medium">{asset.currentPrice}</p>
      </td>
      <td className="py-3 text-right">
        <p className="font-medium">{asset.marketValue}</p>
      </td>
      <td className="py-3 text-right">
        <div className={`flex items-center justify-end ${
          asset.pnlType === 'profit' ? 'text-green-600' : 'text-red-600'
        }`}>
          {asset.pnlType === 'profit' ? (
            <TrendingUp className="h-4 w-4 mr-1" />
          ) : (
            <TrendingDown className="h-4 w-4 mr-1" />
          )}
          <span className="font-medium">{asset.pnl}</span>
        </div>
      </td>
      <td className="py-3 text-right">
        <p className="text-gray-600">{asset.gasFees}</p>
      </td>
    </tr>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Portfolio P&L</h1>
        <p className="text-gray-600">
          Track your profit and loss with accurate gas fee calculations across all assets.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <MetricCard
          title="Total Realized P&L"
          value={data.summary.totalRealizedPnL}
          change={data.summary.realizedChange}
          changeType="positive"
          icon={DollarSign}
          description="Including all gas fees"
        />
        <MetricCard
          title="Total Unrealized P&L"
          value={data.summary.totalUnrealizedPnL}
          change={data.summary.unrealizedChange}
          changeType="positive"
          icon={TrendingUp}
          description="Current market positions"
        />
        <MetricCard
          title="Total Gas Fees"
          value={data.summary.totalGasFees}
          icon={Zap}
          description="All transaction costs"
        />
        <MetricCard
          title="Net P&L Ratio"
          value={data.summary.netPnLRatio}
          change={data.summary.ratioChange}
          changeType="positive"
          icon={Calculator}
          description="Gas-adjusted returns"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* P&L Over Time */}
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">P&L Over Time</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.pnlHistory}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="date" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="realized"
                  stroke="#10B981"
                  strokeWidth={2}
                  name="Realized P&L"
                />
                <Line
                  type="monotone"
                  dataKey="unrealized"
                  stroke="#3B82F6"
                  strokeWidth={2}
                  name="Unrealized P&L"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gas Fees by Asset */}
        <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Gas Fees by Asset</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.gasFeesByAsset}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis dataKey="asset" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                />
                <Bar dataKey="gasFees" fill="#F59E0B" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Asset Breakdown Table */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Asset Breakdown</h3>
          <select
            value={selectedAsset}
            onChange={(e) => setSelectedAsset(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="all">All Assets</option>
            <option value="profitable">Profitable Only</option>
            <option value="losing">Losing Only</option>
          </select>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-200">
                <th className="pb-3">Asset</th>
                <th className="pb-3 text-right">Quantity</th>
                <th className="pb-3 text-right">Avg Cost</th>
                <th className="pb-3 text-right">Current Price</th>
                <th className="pb-3 text-right">Market Value</th>
                <th className="pb-3 text-right">P&L</th>
                <th className="pb-3 text-right">Gas Fees</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {data.assets
                .filter(asset => {
                  if (selectedAsset === 'profitable') return asset.pnlType === 'profit';
                  if (selectedAsset === 'losing') return asset.pnlType === 'loss';
                  return true;
                })
                .map((asset, index) => (
                  <AssetRow key={index} asset={asset} index={index} />
                ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* P&L Methodology */}
      <div className="bg-accent-50 rounded-lg p-6 border border-accent-100">
        <div className="flex items-center mb-3">
          <Calculator className="h-5 w-5 text-accent mr-2" />
          <h3 className="text-lg font-semibold text-accent">P&L Calculation Methodology</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <div>
            <h4 className="font-medium mb-2">Realized P&L:</h4>
            <p>Calculated when assets are sold, including all transaction fees and gas costs from purchase to sale.</p>
          </div>
          <div>
            <h4 className="font-medium mb-2">Unrealized P&L:</h4>
            <p>Current market value minus cost basis, with gas fees from acquisition factored into the cost basis.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;