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
import { Search, Download, Plus, Users, UserCheck, UserX, Phone, Mail, MapPin } from 'lucide-react';

const mockTeamData = [
  { id: 'TM001', name: 'Ahmad Hassan', role: 'Field Coordinator', phone: '+92-300-1234567', email: 'ahmad@ngo.org', location: 'Lahore', status: 'active', joinDate: '2023-06-15' },
  { id: 'TM002', name: 'Fatima Ali', role: 'Finance Manager', phone: '+92-301-2345678', email: 'fatima@ngo.org', location: 'Karachi', status: 'active', joinDate: '2023-08-20' },
  { id: 'TM003', name: 'Muhammad Khan', role: 'Volunteer Coordinator', phone: '+92-302-3456789', email: 'muhammad@ngo.org', location: 'Islamabad', status: 'inactive', joinDate: '2023-04-10' },
  { id: 'TM004', name: 'Aisha Mahmood', role: 'Social Worker', phone: '+92-303-4567890', email: 'aisha@ngo.org', location: 'Lahore', status: 'active', joinDate: '2023-09-05' },
  { id: 'TM005', name: 'Omar Sheikh', role: 'Driver', phone: '+92-304-5678901', email: 'omar@ngo.org', location: 'Karachi', status: 'active', joinDate: '2023-07-12' },
  { id: 'TM006', name: 'Zainab Tariq', role: 'Medical Volunteer', phone: '+92-305-6789012', email: 'zainab@ngo.org', location: 'Lahore', status: 'active', joinDate: '2023-10-18' },
];

export const TeamRecords: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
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

  const filteredData = mockTeamData.filter((record) => {
    const matchesSearch = record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.role.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || record.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    const matchesLocation = locationFilter === 'all' || record.location === locationFilter;
    return matchesSearch && matchesRole && matchesStatus && matchesLocation;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">Team Records</h1>
            <p className="text-muted-foreground">Maintain current active team list with profiles and contact information</p>
          </div>
          <div className="flex gap-2">
            <Button className="btn-secondary-ngo">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button className="btn-primary-ngo">
              <Plus className="mr-2 h-4 w-4" />
              Add Member
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Members</p>
                  <p className="text-2xl font-heading font-bold text-card-foreground">
                    {mockTeamData.length}
                  </p>
                </div>
                <Users className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Members</p>
                  <p className="text-2xl font-heading font-bold text-success">
                    {mockTeamData.filter(r => r.status === 'active').length}
                  </p>
                </div>
                <UserCheck className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Inactive Members</p>
                  <p className="text-2xl font-heading font-bold text-destructive">
                    {mockTeamData.filter(r => r.status === 'inactive').length}
                  </p>
                </div>
                <UserX className="h-8 w-8 text-destructive" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Locations</p>
                  <p className="text-2xl font-heading font-bold text-info">
                    {new Set(mockTeamData.map(r => r.location)).size}
                  </p>
                </div>
                <MapPin className="h-8 w-8 text-info" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Filter Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search by name, role, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 input-ngo"
                />
              </div>
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  <SelectItem value="Field Coordinator">Field Coordinator</SelectItem>
                  <SelectItem value="Finance Manager">Finance Manager</SelectItem>
                  <SelectItem value="Volunteer Coordinator">Volunteer Coordinator</SelectItem>
                  <SelectItem value="Social Worker">Social Worker</SelectItem>
                  <SelectItem value="Driver">Driver</SelectItem>
                  <SelectItem value="Medical Volunteer">Medical Volunteer</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Locations</SelectItem>
                  <SelectItem value="Lahore">Lahore</SelectItem>
                  <SelectItem value="Karachi">Karachi</SelectItem>
                  <SelectItem value="Islamabad">Islamabad</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Team Table */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Team Members</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Join Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.map((record) => (
                    <TableRow key={record.id} className="hover:bg-muted/50">
                      <TableCell className="font-mono text-sm">{record.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                            <span className="text-xs font-medium text-primary">
                              {record.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                          <span className="font-medium">{record.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{record.role}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{record.phone}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Mail className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{record.email}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{record.location}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{record.joinDate}</TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm">
                            Edit
                          </Button>
                          <Button variant="outline" size="sm">
                            Profile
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