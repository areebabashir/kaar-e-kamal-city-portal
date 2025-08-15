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
import { Search, Download, Plus, UtensilsCrossed, Package, Users, MapPin, Calendar } from 'lucide-react';

const mockFoodData = [
  { id: 'FD001', campaignName: 'Winter Relief Package', location: 'Model Town, Lahore', quantity: 250, date: '2024-01-15', volunteer: 'Ahmad Hassan', status: 'completed' },
  { id: 'FD002', campaignName: 'Weekly Food Distribution', location: 'Gulshan-e-Iqbal, Karachi', quantity: 180, date: '2024-01-18', volunteer: 'Fatima Ali', status: 'ongoing' },
  { id: 'FD003', campaignName: 'Emergency Food Aid', location: 'F-7 Sector, Islamabad', quantity: 120, date: '2024-01-20', volunteer: 'Muhammad Khan', status: 'planned' },
  { id: 'FD004', campaignName: 'Monthly Family Support', location: 'Johar Town, Lahore', quantity: 200, date: '2024-01-12', volunteer: 'Aisha Mahmood', status: 'completed' },
  { id: 'FD005', campaignName: 'Orphanage Support Drive', location: 'Clifton, Karachi', quantity: 90, date: '2024-01-25', volunteer: 'Omar Sheikh', status: 'planned' },
];

export const FoodDrive: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="status-approved">Completed</Badge>;
      case 'ongoing':
        return <Badge className="status-active">Ongoing</Badge>;
      case 'planned':
        return <Badge className="status-pending">Planned</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const filteredData = mockFoodData.filter((record) => {
    const matchesSearch = record.campaignName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.volunteer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    const matchesLocation = locationFilter === 'all' || record.location.includes(locationFilter);
    return matchesSearch && matchesStatus && matchesLocation;
  });

  const totalPackages = mockFoodData.reduce((sum, record) => sum + record.quantity, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">Food Drive</h1>
            <p className="text-muted-foreground">Manage distribution of food packages and track campaign progress</p>
          </div>
          <div className="flex gap-2">
            <Button className="btn-secondary-ngo">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button className="btn-primary-ngo">
              <Plus className="mr-2 h-4 w-4" />
              New Campaign
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Campaigns</p>
                  <p className="text-2xl font-heading font-bold text-card-foreground">
                    {mockFoodData.length}
                  </p>
                </div>
                <UtensilsCrossed className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Food Packages</p>
                  <p className="text-2xl font-heading font-bold text-success">
                    {totalPackages}
                  </p>
                </div>
                <Package className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Campaigns</p>
                  <p className="text-2xl font-heading font-bold text-info">
                    {mockFoodData.filter(r => r.status === 'ongoing').length}
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-info" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Volunteers Involved</p>
                  <p className="text-2xl font-heading font-bold text-warning">
                    {new Set(mockFoodData.map(r => r.volunteer)).size}
                  </p>
                </div>
                <Users className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Filter Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search by campaign name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 input-ngo"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="ongoing">Ongoing</SelectItem>
                  <SelectItem value="planned">Planned</SelectItem>
                </SelectContent>
              </Select>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by city" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Cities</SelectItem>
                  <SelectItem value="Lahore">Lahore</SelectItem>
                  <SelectItem value="Karachi">Karachi</SelectItem>
                  <SelectItem value="Islamabad">Islamabad</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Food Campaigns Table */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Food Distribution Campaigns</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Campaign Name</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Quantity</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Volunteer</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.map((record) => (
                    <TableRow key={record.id} className="hover:bg-muted/50">
                      <TableCell className="font-mono text-sm">{record.id}</TableCell>
                      <TableCell className="font-medium">{record.campaignName}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{record.location}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Package className="h-4 w-4 text-primary" />
                          <span className="font-medium">{record.quantity} packages</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{record.date}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Users className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{record.volunteer}</span>
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            Details
                          </Button>
                        </div>
                      </TableCell>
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