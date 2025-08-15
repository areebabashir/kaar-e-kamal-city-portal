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
import { Search, Download, Plus, Moon, Users, MapPin, Calendar, Camera } from 'lucide-react';

const mockAftarData = [
  { id: 'AF001', eventName: 'Community Aftar - Ramadan Week 1', location: 'Central Mosque, Lahore', mealsDistributed: 300, date: '2024-03-15', volunteers: ['Ahmad Hassan', 'Fatima Ali'], status: 'completed' },
  { id: 'AF002', eventName: 'Orphanage Aftar Support', location: 'Dar-ul-Aman, Karachi', mealsDistributed: 150, date: '2024-03-18', volunteers: ['Muhammad Khan'], status: 'completed' },
  { id: 'AF003', eventName: 'Street Children Aftar Drive', location: 'Railway Station, Islamabad', mealsDistributed: 80, date: '2024-03-20', volunteers: ['Aisha Mahmood', 'Omar Sheikh'], status: 'completed' },
  { id: 'AF004', eventName: 'University Aftar Gathering', location: 'Punjab University, Lahore', mealsDistributed: 250, date: '2024-03-22', volunteers: ['Ahmad Hassan'], status: 'completed' },
  { id: 'AF005', eventName: 'Masjid Community Aftar', location: 'Badshahi Mosque, Lahore', mealsDistributed: 400, date: '2024-03-25', volunteers: ['Fatima Ali', 'Muhammad Khan'], status: 'completed' },
];

export const AftarDrive: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');

  const filteredData = mockAftarData.filter((record) => {
    const matchesSearch = record.eventName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.volunteers.some(v => v.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLocation = locationFilter === 'all' || record.location.includes(locationFilter);
    const matchesDate = dateFilter === 'all' || record.date.includes(dateFilter);
    return matchesSearch && matchesLocation && matchesDate;
  });

  const totalMeals = mockAftarData.reduce((sum, record) => sum + record.mealsDistributed, 0);
  const totalVolunteers = new Set(mockAftarData.flatMap(r => r.volunteers)).size;

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground">Aftar Drive</h1>
            <p className="text-muted-foreground">Ramadan aftar meals distribution events and volunteer tracking</p>
          </div>
          <div className="flex gap-2">
            <Button className="btn-secondary-ngo">
              <Download className="mr-2 h-4 w-4" />
              Export Report
            </Button>
            <Button className="btn-primary-ngo">
              <Plus className="mr-2 h-4 w-4" />
              New Event
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Events</p>
                  <p className="text-2xl font-heading font-bold text-card-foreground">
                    {mockAftarData.length}
                  </p>
                </div>
                <Moon className="h-8 w-8 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Meals Served</p>
                  <p className="text-2xl font-heading font-bold text-success">
                    {totalMeals.toLocaleString()}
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
                  <p className="text-sm text-muted-foreground">Volunteers</p>
                  <p className="text-2xl font-heading font-bold text-info">
                    {totalVolunteers}
                  </p>
                </div>
                <Users className="h-8 w-8 text-info" />
              </div>
            </CardContent>
          </Card>

          <Card className="card-ngo">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Avg. per Event</p>
                  <p className="text-2xl font-heading font-bold text-warning">
                    {Math.round(totalMeals / mockAftarData.length)}
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-warning" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters and Search */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Filter Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search by event name or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 input-ngo"
                />
              </div>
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
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Filter by month" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Months</SelectItem>
                  <SelectItem value="2024-03">March 2024</SelectItem>
                  <SelectItem value="2024-04">April 2024</SelectItem>
                  <SelectItem value="2024-05">May 2024</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Events Table */}
        <Card className="card-ngo">
          <CardHeader>
            <CardTitle className="text-card-foreground font-heading">Aftar Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Event Name</TableHead>
                    <TableHead>Location</TableHead>
                    <TableHead>Meals Served</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Volunteers</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredData.map((record) => (
                    <TableRow key={record.id} className="hover:bg-muted/50">
                      <TableCell className="font-mono text-sm">{record.id}</TableCell>
                      <TableCell className="font-medium">{record.eventName}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          <span className="text-sm">{record.location}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4 text-primary" />
                          <span className="font-medium">{record.mealsDistributed} meals</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{record.date}</TableCell>
                      <TableCell>
                        <div className="flex flex-wrap gap-1">
                          {record.volunteers.map((volunteer, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {volunteer}
                            </Badge>
                          ))}
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className="status-approved">Completed</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm">
                            <Camera className="h-3 w-3" />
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