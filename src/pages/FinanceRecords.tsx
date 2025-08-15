import React, { useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { SimpleBarChart } from '@/components/SimpleChart';
import { Search, Download, Plus, TrendingUp, TrendingDown, DollarSign } from 'lucide-react';

const mockFinanceData = [
  { id: 'FN001', date: '2024-01-15', type: 'Income', category: 'Donation', amount: 25000, description: 'Monthly donor contribution' },
  { id: 'FN002', date: '2024-01-14', type: 'Expense', category: 'Food Drive', amount: -15000, description: 'Food packages purchase' },
  { id: 'FN003', date: '2024-01-13', type: 'Income', category: 'Fundraising', amount: 50000, description: 'Charity event proceeds' },
  { id: 'FN004', date: '2024-01-12', type: 'Expense', category: 'Operations', amount: -8000, description: 'Office rent payment' },
  { id: 'FN005', date: '2024-01-11', type: 'Expense', category: 'Team', amount: -12000, description: 'Staff salaries' },
];

const monthlyData = [
  { name: 'Jan', income: 75000, expense: 35000 },
  { name: 'Feb', income: 82000, expense: 42000 },
  { name: 'Mar', income: 78000, expense: 38000 },
  { name: 'Apr', income: 95000, expense: 45000 },
  { name: 'May', income: 88000, expense: 48000 },
  { name: 'Jun', income: 92000, expense: 41000 },
];

export const FinanceRecords: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const totalIncome = mockFinanceData
    .filter(record => record.type === 'Income')
    .reduce((sum, record) => sum + record.amount, 0);

  const totalExpense = mockFinanceData
    .filter(record => record.type === 'Expense')
    .reduce((sum, record) => sum + Math.abs(record.amount), 0);

  const filteredData = mockFinanceData.filter((record) => {
    const matchesSearch = record.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || record.type === typeFilter;
    const matchesCategory = categoryFilter === 'all' || record.category === categoryFilter;
    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">Finance Records</h1>
            <p className="text-muted-foreground">Manage financial transactions and track income vs expenses</p>
          </div>
          <div className="flex gap-2">
            <Button className="btn-secondary-ngo">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button className="btn-primary-ngo">
              <Plus className="mr-2 h-4 w-4" />
              Add Transaction
            </Button>
          </div>
        </div>

        {/* Financial Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="card-ngo">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Income</p>
                  <p className="text-2xl font-heading font-bold text-success">
                    ₹{totalIncome.toLocaleString()}
                  </p>
                </div>
                <TrendingUp className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Expense</p>
                  <p className="text-2xl font-heading font-bold text-destructive">
                    ₹{totalExpense.toLocaleString()}
                  </p>
                </div>
                <TrendingDown className="h-8 w-8 text-destructive" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Net Balance</p>
                  <p className={`text-2xl font-heading font-bold ${
                    (totalIncome - totalExpense) >= 0 ? 'text-success' : 'text-destructive'
                  }`}>
                    ₹{(totalIncome - totalExpense).toLocaleString()}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Monthly Income vs Expense Chart */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Monthly Income vs Expense</CardTitle>
          </CardHeader>
          <CardContent>
            <SimpleBarChart 
              data={monthlyData}
              dataKeys={[
                { key: 'income', color: 'hsl(var(--success))', name: 'Income' },
                { key: 'expense', color: 'hsl(var(--destructive))', name: 'Expense' }
              ]}
              height={300}
            />
          </CardContent>
        </Card>

        {/* Filters and Search */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Filter Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search transactions..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 input-ngo"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="Income">Income</SelectItem>
                  <SelectItem value="Expense">Expense</SelectItem>
                </SelectContent>
              </Select>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="Donation">Donation</SelectItem>
                  <SelectItem value="Food Drive">Food Drive</SelectItem>
                  <SelectItem value="Operations">Operations</SelectItem>
                  <SelectItem value="Team">Team</SelectItem>
                  <SelectItem value="Fundraising">Fundraising</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Transactions Table */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Amount</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.map((record) => (
                    <TableRow key={record.id} className="hover:bg-muted/50">
                      <TableCell className="font-mono text-sm">{record.id}</TableCell>
                      <TableCell className="text-sm">{record.date}</TableCell>
                      <TableCell>
                        <Badge className={record.type === 'Income' ? 'status-approved' : 'status-rejected'}>
                          {record.type}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{record.category}</Badge>
                      </TableCell>
                      <TableCell className={`font-medium ${
                        record.amount >= 0 ? 'text-success' : 'text-destructive'
                      }`}>
                        {record.amount >= 0 ? '+' : ''}₹{Math.abs(record.amount).toLocaleString()}
                      </TableCell>
                      <TableCell className="text-sm">{record.description}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};