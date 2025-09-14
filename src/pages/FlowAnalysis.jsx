import React, { useState } from 'react';
import { Network, ArrowRight, ExternalLink, Filter } from 'lucide-react';
import { mockFlowData } from '../data/mockData';

function FlowAnalysis() {
  const [selectedWallet, setSelectedWallet] = useState('all');
  const [timeRange, setTimeRange] = useState('30d');
  const [data] = useState(mockFlowData);

  const FlowCard = ({ flow, index }) => (
    <div
      className="bg-surface rounded-lg p-6 shadow-card border border-gray-200 animate-slide-up"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${
            flow.type === 'inbound' ? 'bg-green-100' : 'bg-red-100'
          }`}>
            <Network className={`h-5 w-5 ${
              flow.type === 'inbound' ? 'text-green-600' : 'text-red-600'
            }`} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">{flow.source}</h4>
            <p className="text-xs text-gray-500">{flow.protocol}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-gray-900">{flow.amount}</p>
          <p className="text-sm text-gray-500">{flow.value}</p>
        </div>
      </div>
      
      <div className="flex items-center justify-between text-sm text-gray-600">
        <span>{flow.date}</span>
        <div className="flex items-center space-x-2">
          <span>Gas: {flow.gasFee}</span>
          <ExternalLink className="h-4 w-4" />
        </div>
      </div>
    </div>
  );

  const PathVisualization = ({ paths }) => (
    <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">Fund Flow Paths</h3>
      <div className="space-y-4">
        {paths.map((path, index) => (
          <div key={index} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <div className="flex-1 flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-xs font-medium text-blue-600">{path.from.slice(0, 4)}</span>
              </div>
              <span className="text-sm text-gray-600">{path.from}</span>
            </div>
            
            <ArrowRight className="h-4 w-4 text-gray-400" />
            
            <div className="flex-1 flex items-center space-x-2">
              <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-xs font-medium text-green-600">{path.to.slice(0, 4)}</span>
              </div>
              <span className="text-sm text-gray-600">{path.to}</span>
            </div>
            
            <div className="text-right">
              <p className="text-sm font-medium text-gray-900">{path.amount}</p>
              <p className="text-xs text-gray-500">{path.value}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Flow Analysis</h1>
        <p className="text-gray-600">
          Visualize and track the movement of funds across your wallets and protocols.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>
          
          <select
            value={selectedWallet}
            onChange={(e) => setSelectedWallet(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="all">All Wallets</option>
            {data.wallets.map((wallet) => (
              <option key={wallet.address} value={wallet.address}>
                {wallet.name} ({wallet.address.slice(0, 8)}...)
              </option>
            ))}
          </select>
          
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
        </div>
      </div>

      {/* Path Visualization */}
      <PathVisualization paths={data.flowPaths} />

      {/* Flow Analysis Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Inbound Flows */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Inbound Flows</h3>
          <div className="space-y-4">
            {data.inboundFlows.map((flow, index) => (
              <FlowCard key={`inbound-${index}`} flow={flow} index={index} />
            ))}
          </div>
        </div>

        {/* Outbound Flows */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Outbound Flows</h3>
          <div className="space-y-4">
            {data.outboundFlows.map((flow, index) => (
              <FlowCard key={`outbound-${index}`} flow={flow} index={index} />
            ))}
          </div>
        </div>
      </div>

      {/* Source Analysis */}
      <div className="bg-surface rounded-lg p-6 shadow-card border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Source Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {data.sourceAnalysis.map((source, index) => (
            <div key={index} className="text-center p-4 bg-gray-50 rounded-lg">
              <p className="text-2xl font-bold text-gray-900">{source.percentage}%</p>
              <p className="text-sm text-gray-600 mt-1">{source.source}</p>
              <p className="text-xs text-gray-500 mt-1">{source.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FlowAnalysis;