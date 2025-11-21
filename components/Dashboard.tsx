import React, { useState } from 'react';
import { Order, OrderStatus } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, AreaChart, Area } from 'recharts';
import { DollarSign, Package, Loader2, CheckCircle2, Sparkles, TrendingUp, Calendar, MapPin } from 'lucide-react';
import { geminiService } from '../services/geminiService';

interface DashboardProps {
  orders: Order[];
}

// Brand Palette: Primary #009ee1
const BRAND_COLOR = '#009ee1';
const COLORS = ['#009ee1', '#0ea5e9', '#38bdf8', '#7dd3fc', '#bae6fd'];

const Dashboard: React.FC<DashboardProps> = ({ orders }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);

  const totalRevenue = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const pendingOrders = orders.filter(o => o.status === OrderStatus.PENDING).length;
  const completedOrders = orders.filter(o => o.status === OrderStatus.DELIVERED).length;
  
  // Prepare Chart Data: Revenue by Location
  const locationDataRaw: Record<string, number> = {};
  orders.forEach(o => {
    locationDataRaw[o.location] = (locationDataRaw[o.location] || 0) + o.totalAmount;
  });
  
  const locationData = Object.keys(locationDataRaw).map(loc => ({
    name: loc,
    value: locationDataRaw[loc]
  }));

  // Prepare Chart Data: Source Distribution
  const sourceDataRaw: Record<string, number> = {};
  orders.forEach(o => {
    const source = o.orderSource || 'Other';
    sourceDataRaw[source] = (sourceDataRaw[source] || 0) + 1;
  });

  const sourceData = Object.keys(sourceDataRaw).map(s => ({
    name: s,
    value: sourceDataRaw[s]
  }));

  const handleGenerateInsight = async () => {
    setLoadingInsight(true);
    const text = await geminiService.generateInsights(orders);
    setInsight(text);
    setLoadingInsight(false);
  };

  const StatCard = ({ title, value, icon: Icon, colorClass, bgClass, delay }: any) => (
    <div className={`bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-all duration-300 animate-fade-in-up`} style={{ animationDelay: delay }}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-gray-500 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800 group-hover:text-[#009ee1] transition-colors">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${bgClass} ${colorClass} group-hover:scale-110 transition-transform`}>
          <Icon size={24} />
        </div>
      </div>
      <div className={`absolute bottom-0 left-0 w-full h-1 ${bgClass.replace('bg-', 'bg-opacity-100 ')} transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left`}></div>
    </div>
  );

  return (
    <div className="p-4 md:p-8 space-y-8 animate-fade-in pb-20 bg-gray-50/50 min-h-full">
      
      {/* Hero Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#009ee1] to-cyan-500 shadow-lg text-white p-8 md:p-10">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">Dashboard Overview</h1>
            <p className="text-blue-50 opacity-90">Here's what's happening with your orders today.</p>
          </div>
          <div className="flex gap-3">
             <div className="bg-white/20 backdrop-blur-md px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                <Calendar size={16} />
                {new Date().toLocaleDateString()}
             </div>
          </div>
        </div>
        
        {/* Decorative Circles */}
        <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
      </div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-6 md:-mt-8 px-2 md:px-4">
        <StatCard 
          title="Total Revenue" 
          value={`₹${totalRevenue.toLocaleString('en-IN')}`} 
          icon={DollarSign} 
          colorClass="text-[#009ee1]"
          bgClass="bg-[#e0f6ff]"
          delay="0ms"
        />
        <StatCard 
          title="Total Orders" 
          value={orders.length} 
          icon={Package} 
          colorClass="text-violet-600"
          bgClass="bg-violet-50"
          delay="100ms"
        />
        <StatCard 
          title="Pending" 
          value={pendingOrders} 
          icon={Loader2} 
          colorClass="text-amber-600"
          bgClass="bg-amber-50"
          delay="200ms"
        />
        <StatCard 
          title="Delivered" 
          value={completedOrders} 
          icon={CheckCircle2} 
          colorClass="text-emerald-600"
          bgClass="bg-emerald-50"
          delay="300ms"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* AI Business Assistant */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden relative group">
           <div className="absolute top-0 left-0 w-1 h-full bg-[#009ee1]"></div>
           <div className="p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#009ee1] rounded-xl text-white shadow-lg shadow-blue-200">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-gray-800">AI Sales Insights</h2>
                    <p className="text-sm text-gray-500">Powered by Gemini 2.5</p>
                  </div>
                </div>
                <button 
                  onClick={handleGenerateInsight}
                  disabled={loadingInsight}
                  className="bg-[#009ee1] text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-[#008ac4] transition-all disabled:opacity-50 flex items-center gap-2 shadow-md shadow-blue-100"
                >
                  {loadingInsight ? <Loader2 className="animate-spin" size={16} /> : <Sparkles size={16} />}
                  {insight ? "Refresh Analysis" : "Generate Report"}
                </button>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 border border-gray-100 min-h-[120px] flex items-center justify-center">
                {insight ? (
                  <div className="w-full text-gray-700 prose prose-sm max-w-none animate-fade-in text-left">
                    <div dangerouslySetInnerHTML={{ __html: insight.replace(/\*\*(.*?)\*\*/g, '<b class="text-[#009ee1]">$1</b>').replace(/\n/g, '<br/>') }} />
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-gray-400 text-sm">Click 'Generate Report' to analyze your sales performance.</p>
                  </div>
                )}
              </div>
           </div>
        </div>

        {/* Charts Section */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[400px]">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
              <MapPin size={18} className="text-[#009ee1]" />
              Sales by Location
            </h3>
          </div>
          <ResponsiveContainer width="100%" height="85%">
            <AreaChart data={locationData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#009ee1" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#009ee1" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis dataKey="name" tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.1)' }}
                itemStyle={{ color: '#009ee1', fontWeight: 'bold' }}
                cursor={{ stroke: '#009ee1', strokeWidth: 1, strokeDasharray: '4 4' }}
                formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']} 
              />
              <Area type="monotone" dataKey="value" stroke="#009ee1" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-[400px]">
          <h3 className="text-lg font-bold mb-2 text-gray-800 flex items-center gap-2">
             <TrendingUp size={18} className="text-[#009ee1]" />
             Order Sources
          </h3>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={sourceData}
                cx="50%"
                cy="50%"
                innerRadius={80}
                outerRadius={110}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {sourceData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 30px -10px rgba(0, 0, 0, 0.1)' }} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;