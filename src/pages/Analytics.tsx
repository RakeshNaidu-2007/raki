import { BarChart, Bar, LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Calendar } from 'lucide-react'
import './Analytics.css'

const chartData = [
  { date: '01 Nov', users: 120, sessions: 240, views: 420 },
  { date: '02 Nov', users: 221, sessions: 229, views: 520 },
  { date: '03 Nov', users: 200, sessions: 200, views: 500 },
  { date: '04 Nov', users: 278, sessions: 408, views: 780 },
  { date: '05 Nov', users: 189, sessions: 680, views: 390 },
  { date: '06 Nov', users: 239, sessions: 250, views: 500 },
  { date: '07 Nov', users: 200, sessions: 221, views: 200 },
]

const conversionData = [
  { day: 'Mon', conversion: 65 },
  { day: 'Tue', conversion: 78 },
  { day: 'Wed', conversion: 82 },
  { day: 'Thu', conversion: 75 },
  { day: 'Fri', conversion: 88 },
  { day: 'Sat', conversion: 72 },
  { day: 'Sun', conversion: 68 },
]

function Analytics() {
  return (
    <div className="analytics-page">
      <div className="page-header">
        <div>
          <h1>Analytics</h1>
          <p>Track your business performance metrics</p>
        </div>
        <button className="btn btn-secondary">
          <Calendar size={20} />
          Date Range
        </button>
      </div>

      <div className="analytics-grid">
        <div className="metric-card">
          <h3>Total Visitors</h3>
          <p className="value">23,456</p>
          <small>↑ 12% from last week</small>
        </div>
        <div className="metric-card">
          <h3>Average Session Duration</h3>
          <p className="value">5m 23s</p>
          <small>↑ 2m 15s from last week</small>
        </div>
        <div className="metric-card">
          <h3>Conversion Rate</h3>
          <p className="value">3.24%</p>
          <small>↑ 0.5% from last week</small>
        </div>
        <div className="metric-card">
          <h3>Bounce Rate</h3>
          <p className="value">42.3%</p>
          <small>↓ 5.2% from last week</small>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card large">
          <h2>Traffic Overview</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#667eea" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#667eea" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="users" stroke="#667eea" fillOpacity={1} fill="url(#colorUsers)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="charts-row">
        <div className="chart-card">
          <h2>Sessions & Views</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="sessions" stroke="#764ba2" strokeWidth={2} />
              <Line type="monotone" dataKey="views" stroke="#f093fb" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h2>Daily Conversion Rate</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={conversionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="conversion" fill="#667eea" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="data-table">
        <h2>Top Pages</h2>
        <table>
          <thead>
            <tr>
              <th>Page</th>
              <th>Visitors</th>
              <th>Views</th>
              <th>Avg. Duration</th>
              <th>Bounce Rate</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>/home</td>
              <td>5,234</td>
              <td>8,456</td>
              <td>3m 24s</td>
              <td>32%</td>
            </tr>
            <tr>
              <td>/products</td>
              <td>4,123</td>
              <td>6,789</td>
              <td>4m 12s</td>
              <td>28%</td>
            </tr>
            <tr>
              <td>/blog</td>
              <td>3,456</td>
              <td>5,234</td>
              <td>5m 45s</td>
              <td>24%</td>
            </tr>
            <tr>
              <td>/about</td>
              <td>2,123</td>
              <td>3,456</td>
              <td>2m 30s</td>
              <td>45%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Analytics
