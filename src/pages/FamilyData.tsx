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
import { Search, Download, Plus, Home, Users, MapPin, Phone, Eye, History, Shield } from 'lucide-react';

const mockFamilyData = [
  { id: 'FM001', familyHead: 'Muhammad Ali', familySize: 5, address: 'Street 12, Model Town, Lahore', totalAid: 45000, lastAid: '2024-01-10', aidType: 'Food & Cash', status: 'active', phone: '+92-300-1234567' },
  { id: 'FM002', familyHead: 'Fatima Begum', familySize: 3, address: 'Block B, Gulistan Colony, Karachi', totalAid: 28000, lastAid: '2024-01-05', aidType: 'Medical', status: 'active', phone: '+92-301-2345678' },
  { id: 'FM003', familyHead: 'Ahmed Hassan', familySize: 7, address: 'House 45, F-8/2, Islamabad', totalAid: 62000, lastAid: '2023-12-20', aidType: 'Food', status: 'inactive', phone: '+92-302-3456789' },
  { id: 'FM004', familyHead: 'Khadija Malik', familySize: 4, address: 'Lane 5, Johar Town, Lahore', totalAid: 35000, lastAid: '2024-01-15', aidType: 'Education', status: 'active', phone: '+92-303-4567890' },
  { id: 'FM005', familyHead: 'Usman Sheikh', familySize: 6, address: 'Flat 3A, Nazimabad, Karachi', totalAid: 52000, lastAid: '2024-01-08', aidType: 'Food & Medical', status: 'active', phone: '+92-304-5678901' },
];

export const FamilyData: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [aidTypeFilter, setAidTypeFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge className="status-approved">Active</Badge>;
      case 'inactive':
        return <Badge className="status-rejected">Inactive</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getAidTypeBadge = (aidType: string) => {
    const colors = {
      'Food': 'status-active',
      'Medical': 'status-pending', 
      'Education': 'status-approved',
      'Food & Cash': 'status-approved',
      'Food & Medical': 'status-pending'
    };
    return <Badge className={colors[aidType as keyof typeof colors] || 'status-active'}>{aidType}</Badge>;
  };

  const filteredData = mockFamilyData.filter((record) => {
    const matchesSearch = record.familyHead.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    const matchesAidType = aidTypeFilter === 'all' || record.aidType.includes(aidTypeFilter);
    const matchesLocation = locationFilter === 'all' || record.address.includes(locationFilter);
    return matchesSearch && matchesStatus && matchesAidType && matchesLocation;
  });

  const totalFamilies = mockFamilyData.length;
  const totalBeneficiaries = mockFamilyData.reduce((sum, family) => sum + family.familySize, 0);
  const totalAidDistributed = mockFamilyData.reduce((sum, family) => sum + family.totalAid, 0);

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">Family Data</h1>
            <p className="text-muted-foreground">Confidential database of supported families with aid history</p>
          </div>
          <div className="flex gap-2">
            <Button className="btn-secondary-ngo">
              <Download className="mr-2 h-4 w-4" />
              <Shield className="mr-1 h-3 w-3" />
              Secure Export
            </Button>
            <Button className="btn-primary-ngo">
              <Plus className="mr-2 h-4 w-4" />
              Add Family
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Families</p>
                  <p className="text-2xl font-heading font-bold text-card-foreground">
                    {totalFamilies}
                  </p>
                </div>
                <Home className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Beneficiaries</p>
                  <p className="text-2xl font-heading font-bold text-success">
                    {totalBeneficiaries}
                  </p>
                </div>
                <Users className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Aid Given</p>
                  <p className="text-2xl font-heading font-bold text-info">
                    ₹{totalAidDistributed.toLocaleString()}
                  </p>
                </div>
                <History className="h-8 w-8 text-info" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Cases</p>
                  <p className="text-2xl font-heading font-bold text-warning">
                    {mockFamilyData.filter(f => f.status === 'active').length}
                  </p>
                </div>
                <Shield className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Confidential Warning */}
        <Card className="border-warning bg-warning/5">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2 text-warning">
              <Shield className="h-5 w-5" />
              <p className="font-medium">Confidential Data - Handle with care and ensure data protection compliance</p>
            </div>
          </CardContent>
        </Card>

        {/* Filters and Search */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Filter Family Records</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search families..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 input-ngo"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Select value={aidTypeFilter} onValueChange={setAidTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by aid type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Aid Types</SelectItem>
                  <SelectItem value="Food">Food</SelectItem>
                  <SelectItem value="Medical">Medical</SelectItem>
                  <SelectItem value="Education">Education</SelectItem>
                  <SelectItem value="Cash">Cash</SelectItem>
                </SelectContent>
              </Select>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger>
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

        {/* Family Records Table */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Family Database</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Family Head</TableHead>
                    <TableHead>Family Size</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Total Aid</TableHead>
                    <TableHead>Last Aid</TableHead>
                    <TableHead>Aid Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.map((record) => (
                    <TableRow key={record.id} className="hover:bg-muted/50">
                      <TableCell className="font-mono text-sm">{record.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Home className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{record.familyHead}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4 text-primary" />
                          <span className="font-medium">{record.familySize} members</span>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-xs">
                        <div className="flex items-start space-x-1">
                          <MapPin className="h-3 w-3 text-muted-foreground mt-1" />
                          <span className="text-sm truncate" title={record.address}>
                            {record.address}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{record.phone}</span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium text-success">
                        ₹{record.totalAid.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-sm">{record.lastAid}</TableCell>
                      <TableCell>{getAidTypeBadge(record.aidType)}</TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm">
                            <Eye className="h-3 w-3" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <History className="h-3 w-3" />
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