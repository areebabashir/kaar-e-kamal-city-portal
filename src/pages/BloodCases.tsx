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
import { Search, Download, Plus, Droplet, AlertTriangle, CheckCircle, Clock, User, Phone, MapPin } from 'lucide-react';

const mockBloodData = [
  { id: 'BC001', patientName: 'Ahmad Hassan', bloodGroup: 'O+', hospital: 'Services Hospital, Lahore', donorAssigned: 'Muhammad Ali', status: 'completed', urgency: 'high', requestDate: '2024-01-15', phone: '+92-300-1234567' },
  { id: 'BC002', patientName: 'Fatima Malik', bloodGroup: 'A-', hospital: 'Aga Khan Hospital, Karachi', donorAssigned: 'Pending', status: 'pending', urgency: 'high', requestDate: '2024-01-18', phone: '+92-301-2345678' },
  { id: 'BC003', patientName: 'Usman Sheikh', bloodGroup: 'B+', hospital: 'PIMS Hospital, Islamabad', donorAssigned: 'Ali Ahmed', status: 'in-progress', urgency: 'medium', requestDate: '2024-01-16', phone: '+92-302-3456789' },
  { id: 'BC004', patientName: 'Aisha Khan', bloodGroup: 'AB+', hospital: 'Mayo Hospital, Lahore', donorAssigned: 'Hassan Shah', status: 'completed', urgency: 'low', requestDate: '2024-01-10', phone: '+92-303-4567890' },
  { id: 'BC005', patientName: 'Omar Ali', bloodGroup: 'O-', hospital: 'Liaquat Hospital, Karachi', donorAssigned: 'Pending', status: 'pending', urgency: 'high', requestDate: '2024-01-19', phone: '+92-304-5678901' },
];

export const BloodCases: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [urgencyFilter, setUrgencyFilter] = useState('all');
  const [bloodGroupFilter, setBloodGroupFilter] = useState('all');

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="status-approved">Completed</Badge>;
      case 'in-progress':
        return <Badge className="status-active">In Progress</Badge>;
      case 'pending':
        return <Badge className="status-pending">Pending</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getUrgencyBadge = (urgency: string) => {
    switch (urgency) {
      case 'high':
        return <Badge className="status-rejected">High</Badge>;
      case 'medium':
        return <Badge className="status-pending">Medium</Badge>;
      case 'low':
        return <Badge className="status-active">Low</Badge>;
      default:
        return <Badge variant="outline">{urgency}</Badge>;
    }
  };

  const getBloodGroupBadge = (bloodGroup: string) => {
    const colors = {
      'O+': 'bg-red-100 text-red-800',
      'O-': 'bg-red-100 text-red-800',
      'A+': 'bg-blue-100 text-blue-800',
      'A-': 'bg-blue-100 text-blue-800',
      'B+': 'bg-green-100 text-green-800',
      'B-': 'bg-green-100 text-green-800',
      'AB+': 'bg-purple-100 text-purple-800',
      'AB-': 'bg-purple-100 text-purple-800'
    };
    return <Badge className={colors[bloodGroup as keyof typeof colors] || 'bg-gray-100 text-gray-800'}>{bloodGroup}</Badge>;
  };

  const filteredData = mockBloodData.filter((record) => {
    const matchesSearch = record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.hospital.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || record.status === statusFilter;
    const matchesUrgency = urgencyFilter === 'all' || record.urgency === urgencyFilter;
    const matchesBloodGroup = bloodGroupFilter === 'all' || record.bloodGroup === bloodGroupFilter;
    return matchesSearch && matchesStatus && matchesUrgency && matchesBloodGroup;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">Blood Cases</h1>
            <p className="text-muted-foreground">Track blood donation requests and donor assignments</p>
          </div>
          <div className="flex gap-2">
            <Button className="btn-secondary-ngo">
              <Download className="mr-2 h-4 w-4" />
              Export
            </Button>
            <Button className="btn-primary-ngo">
              <Plus className="mr-2 h-4 w-4" />
              New Request
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Requests</p>
                  <p className="text-2xl font-heading font-bold text-card-foreground">
                    {mockBloodData.length}
                  </p>
                </div>
                <Droplet className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-2xl font-heading font-bold text-success">
                    {mockBloodData.filter(r => r.status === 'completed').length}
                  </p>
                </div>
                <CheckCircle className="h-8 w-8 text-success" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <p className="text-2xl font-heading font-bold text-warning">
                    {mockBloodData.filter(r => r.status === 'pending').length}
                  </p>
                </div>
                <Clock className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Urgent Cases</p>
                  <p className="text-2xl font-heading font-bold text-destructive">
                    {mockBloodData.filter(r => r.urgency === 'high').length}
                  </p>
                </div>
                <AlertTriangle className="h-8 w-8 text-destructive" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Urgent Cases Alert */}
        {mockBloodData.filter(r => r.urgency === 'high' && r.status === 'pending').length > 0 && (
          <Card className="border-destructive bg-destructive/5">
            <CardContent className="p-4">
              <div className="flex items-center space-x-2 text-destructive">
                <AlertTriangle className="h-5 w-5" />
                <p className="font-medium">
                  {mockBloodData.filter(r => r.urgency === 'high' && r.status === 'pending').length} urgent blood request(s) need immediate attention!
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filters and Search */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Filter Blood Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search by patient or hospital..."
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
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
              <Select value={urgencyFilter} onValueChange={setUrgencyFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by urgency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Urgencies</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={bloodGroupFilter} onValueChange={setBloodGroupFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by blood group" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Blood Groups</SelectItem>
                  <SelectItem value="O+">O+</SelectItem>
                  <SelectItem value="O-">O-</SelectItem>
                  <SelectItem value="A+">A+</SelectItem>
                  <SelectItem value="A-">A-</SelectItem>
                  <SelectItem value="B+">B+</SelectItem>
                  <SelectItem value="B-">B-</SelectItem>
                  <SelectItem value="AB+">AB+</SelectItem>
                  <SelectItem value="AB-">AB-</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Blood Cases Table */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Blood Donation Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Patient</TableHead>
                    <TableHead>Blood Group</TableHead>
                    <TableHead>Hospital</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Donor</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Urgency</TableHead>
                    <TableHead>Request Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.map((record) => (
                    <TableRow key={record.id} className="hover:bg-muted/50">
                      <TableCell className="font-mono text-sm">{record.id}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          <span className="font-medium">{record.patientName}</span>
                        </div>
                      </TableCell>
                      <TableCell>{getBloodGroupBadge(record.bloodGroup)}</TableCell>
                      <TableCell className="max-w-xs">
                        <div className="flex items-start space-x-1">
                          <MapPin className="h-3 w-3 text-muted-foreground mt-1" />
                          <span className="text-sm truncate" title={record.hospital}>
                            {record.hospital}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Phone className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{record.phone}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        {record.donorAssigned === 'Pending' ? (
                          <Badge variant="outline">No Donor</Badge>
                        ) : (
                          <div className="flex items-center space-x-1">
                            <User className="h-3 w-3 text-success" />
                            <span className="text-sm text-success">{record.donorAssigned}</span>
                          </div>
                        )}
                      </TableCell>
                      <TableCell>{getStatusBadge(record.status)}</TableCell>
                      <TableCell>{getUrgencyBadge(record.urgency)}</TableCell>
                      <TableCell className="text-sm">{record.requestDate}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          {record.status === 'pending' && (
                            <Button size="sm" className="btn-primary-ngo">
                              <User className="h-3 w-3 mr-1" />
                              Assign
                            </Button>
                          )}
                          <Button variant="outline" size="sm">
                            View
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