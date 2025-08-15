import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SimpleBarChart, SimplePieChart } from '@/components/SimpleChart';
import {
  Users,
  DollarSign,
  ClipboardCheck,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Clock,
  XCircle
} from 'lucide-react';

const statsData = [
  { title: 'Total Records', value: '2,847', icon: ClipboardCheck, change: '+12%', trend: 'up' },
  { title: 'Active Cases', value: '156', icon: Users, change: '+8%', trend: 'up' },
  { title: 'Monthly Budget', value: '₹48,250', icon: DollarSign, change: '-3%', trend: 'down' },
  { title: 'Team Members', value: '24', icon: Users, change: '+2', trend: 'up' },
];

const verificationData = [
  { name: 'Jan', pending: 45, approved: 78, rejected: 12 },
  { name: 'Feb', pending: 52, approved: 85, rejected: 8 },
  { name: 'Mar', pending: 38, approved: 92, rejected: 15 },
  { name: 'Apr', pending: 64, approved: 67, rejected: 20 },
  { name: 'May', pending: 71, approved: 89, rejected: 11 },
  { name: 'Jun', pending: 43, approved: 95, rejected: 7 },
];

const driveData = [
  { name: 'Food Drive', value: 45, color: '#f8db69' },
  { name: 'Rozgar Drive', value: 32, color: '#000000' },
  { name: 'Aftar Drive', value: 18, color: '#fbbf24' },
  { name: 'Blood Cases', value: 25, color: '#dc2626' },
];

const recentActivities = [
  { id: 1, type: 'verification', message: 'New volunteer verification request', status: 'pending', time: '2 mins ago' },
  { id: 2, type: 'finance', message: 'Monthly expense report generated', status: 'completed', time: '15 mins ago' },
  { id: 3, type: 'team', message: 'New team member added', status: 'completed', time: '1 hour ago' },
  { id: 4, type: 'blood', message: 'Urgent blood request - AB+', status: 'urgent', time: '2 hours ago' },
  { id: 5, type: 'food', message: 'Food drive scheduled for tomorrow', status: 'scheduled', time: '3 hours ago' },
];

export const DashboardOverview: React.FC = () => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsData.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="card-ngo card-ngo-hover">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{stat.title}</p>
                    <p className="text-2xl font-heading font-bold text-card-foreground">
                      {stat.value}
                    </p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className={cn(
                        'h-4 w-4 mr-1',
                        stat.trend === 'up' ? 'text-success' : 'text-destructive'
                      )} />
                      <span className={cn(
                        'text-sm font-medium',
                        stat.trend === 'up' ? 'text-success' : 'text-destructive'
                      )}>
                        {stat.change}
                      </span>
                    </div>
                  </div>
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Verification Trends */}
        <Card className="col-span-2 card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Verification Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleBarChart 
              data={verificationData}
              dataKeys={[
                { key: 'approved', color: 'hsl(var(--success))', name: 'Approved' },
                { key: 'pending', color: 'hsl(var(--warning))', name: 'Pending' },
                { key: 'rejected', color: 'hsl(var(--destructive))', name: 'Rejected' }
              ]}
              height={300}
            />
          </CardContent>
        </Card>

        {/* Drive Distribution */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Drive Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <SimplePieChart data={driveData} height={300} />
            <div className="mt-4 space-y-2">
              {driveData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">{item.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activities & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activities */}
        <Card className="col-span-2 card-ngo">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-card-foreground font-heading">Recent Activities</CardTitle>
            <Button variant="outline" size="sm" className="btn-outline-ngo">
              View All
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivities.map((activity) => {
                const getStatusBadge = (status: string) => {
                  switch (status) {
                    case 'pending':
                      return <Badge className="status-pending">Pending</Badge>;
                    case 'completed':
                      return <Badge className="status-approved">Completed</Badge>;
                    case 'urgent':
                      return <Badge className="status-rejected">Urgent</Badge>;
                    case 'scheduled':
                      return <Badge className="status-active">Scheduled</Badge>;
                    default:
                      return <Badge variant="secondary">{status}</Badge>;
                  }
                };

                const getActivityIcon = (type: string) => {
                  switch (type) {
                    case 'verification':
                      return <ClipboardCheck className="h-4 w-4" />;
                    case 'finance':
                      return <DollarSign className="h-4 w-4" />;
                    case 'team':
                      return <Users className="h-4 w-4" />;
                    case 'blood':
                      return <AlertTriangle className="h-4 w-4" />;
                    default:
                      return <Clock className="h-4 w-4" />;
                  }
                };

                return (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-card-foreground mb-1">{activity.message}</p>
                      <div className="flex items-center justify-between">
                        {getStatusBadge(activity.status)}
                        <span className="text-xs text-muted-foreground">{activity.time}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Button className="w-full justify-start btn-primary-ngo">
                <ClipboardCheck className="mr-2 h-4 w-4" />
                New Verification
              </Button>
              <Button className="w-full justify-start btn-secondary-ngo">
                <Users className="mr-2 h-4 w-4" />
                Add Team Member
              </Button>
              <Button className="w-full justify-start btn-outline-ngo">
                <DollarSign className="mr-2 h-4 w-4" />
                Finance Entry
              </Button>
              <Button className="w-full justify-start btn-outline-ngo">
                <TrendingUp className="mr-2 h-4 w-4" />
                Generate Report
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}