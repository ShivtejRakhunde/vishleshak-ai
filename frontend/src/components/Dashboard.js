import React, { useState, useEffect } from 'react';
import {
  Container, Grid, Card, CardContent, Typography, Box, Alert,
  CircularProgress, Paper, Button, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, List, ListItem, ListItemText,
  ListItemIcon, Avatar, Chip, LinearProgress, Tabs, Tab
} from '@mui/material';
import {
  Work, People, Assessment, TrendingUp, Analytics, PersonAdd,
  Business, School, LocationOn, Email, Phone, CheckCircle,
  Schedule, Star, Upload, Download, Search
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';

const StatCard = ({ title, value, icon, color, onClick, subtitle, trend }) => (
  <Card sx={{ 
    height: '100%', 
    background: `linear-gradient(135deg, ${color} 0%, ${color}CC 100%)`, 
    color: 'white',
    cursor: onClick ? 'pointer' : 'default',
    '&:hover': onClick ? { transform: 'translateY(-2px)', boxShadow: 3 } : {},
    transition: 'all 0.3s ease'
  }}
  onClick={onClick}
  >
    <CardContent>
      <Box display="flex" alignItems="center" justifyContent="space-between">
        <Box>
          <Typography variant="h4" component="div" fontWeight="bold">
            {value}
          </Typography>
          <Typography variant="h6" component="div">
            {title}
          </Typography>
          {subtitle && (
            <Typography variant="body2" sx={{ opacity: 0.8 }}>
              {subtitle}
            </Typography>
          )}
          {trend && (
            <Box display="flex" alignItems="center" mt={1}>
              <TrendingUp fontSize="small" />
              <Typography variant="caption" sx={{ ml: 0.5 }}>
                {trend}
              </Typography>
            </Box>
          )}
        </Box>
        <Box>{React.cloneElement(icon, { sx: { fontSize: 40 } })}</Box>
      </Box>
    </CardContent>
  </Card>
);

const AdminDashboard = ({ analytics }) => {
  const navigate = useNavigate();

  return (
    <>
      <Typography variant="h4" gutterBottom color="error">
        Admin Dashboard - Platform Management
      </Typography>
      <Typography variant="body1" color="textSecondary" paragraph>
        Monitor platform health, user activity, and system performance
      </Typography>

      {/* Admin Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Users"
            value={analytics?.totalCandidates + analytics?.totalRecruiters || 136}
            icon={<People />}
            color="#d32f2f"
            subtitle="All platform users"
            trend="+8 this week"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Jobs"
            value={analytics?.activeJobs || 18}
            icon={<Work />}
            color="#1976d2"
            subtitle={`${analytics?.totalJobs || 25} total jobs`}
            trend="+3 today"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="System Health"
            value="99.8%"
            icon={<Assessment />}
            color="#388e3c"
            subtitle="Uptime this month"
            trend="Excellent"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Revenue"
            value="₹2.4L"
            icon={<Analytics />}
            color="#f57c00"
            subtitle="This month"
            trend="+15% vs last month"
          />
        </Grid>
      </Grid>

      {/* Admin-specific content */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Platform Activity Overview</Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={[
                { month: 'Jan', users: 45, jobs: 12, applications: 89 },
                { month: 'Feb', users: 52, jobs: 19, applications: 134 },
                { month: 'Mar', users: 48, jobs: 15, applications: 156 },
                { month: 'Apr', users: 67, jobs: 22, applications: 203 },
                { month: 'May', users: 59, jobs: 18, applications: 178 },
                { month: 'Jun', users: 73, jobs: 25, applications: 267 }
              ]}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="users" stroke="#d32f2f" strokeWidth={2} name="New Users" />
                <Line type="monotone" dataKey="jobs" stroke="#1976d2" strokeWidth={2} name="Jobs Posted" />
                <Line type="monotone" dataKey="applications" stroke="#388e3c" strokeWidth={2} name="Applications" />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>System Alerts</Typography>
            <List dense>
              <ListItem>
                <ListItemIcon><CheckCircle color="success" /></ListItemIcon>
                <ListItemText 
                  primary="All Services Online" 
                  secondary="Backend, ML, Database healthy"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon><Schedule color="warning" /></ListItemIcon>
                <ListItemText 
                  primary="Scheduled Maintenance" 
                  secondary="Database backup in 2 hours"
                />
              </ListItem>
              <ListItem>
                <ListItemIcon><Analytics color="info" /></ListItemIcon>
                <ListItemText 
                  primary="High Traffic" 
                  secondary="150% above normal load"
                />
              </ListItem>
            </List>

            <Box mt={2}>
              <Button variant="contained" color="error" fullWidth startIcon={<Analytics />}>
                View Full System Status
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Recent User Activity</Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>User</TableCell>
                    <TableCell>Role</TableCell>
                    <TableCell>Activity</TableCell>
                    <TableCell>Time</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>JD</Avatar>
                        John Doe
                      </Box>
                    </TableCell>
                    <TableCell><Chip label="Candidate" color="secondary" size="small" /></TableCell>
                    <TableCell>Applied to Senior Developer</TableCell>
                    <TableCell>5 minutes ago</TableCell>
                    <TableCell><Chip label="Active" color="success" size="small" /></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Avatar sx={{ mr: 2, bgcolor: 'secondary.main' }}>MS</Avatar>
                        Maria Smith
                      </Box>
                    </TableCell>
                    <TableCell><Chip label="Recruiter" color="primary" size="small" /></TableCell>
                    <TableCell>Posted new job: DevOps Engineer</TableCell>
                    <TableCell>2 hours ago</TableCell>
                    <TableCell><Chip label="Active" color="success" size="small" /></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>
                      <Box display="flex" alignItems="center">
                        <Avatar sx={{ mr: 2, bgcolor: 'warning.main' }}>RK</Avatar>
                        Raj Kumar
                      </Box>
                    </TableCell>
                    <TableCell><Chip label="Candidate" color="secondary" size="small" /></TableCell>
                    <TableCell>Updated resume</TableCell>
                    <TableCell>1 day ago</TableCell>
                    <TableCell><Chip label="Active" color="success" size="small" /></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

const RecruiterDashboard = ({ analytics }) => {
  const navigate = useNavigate();

  return (
    <>
      <Typography variant="h4" gutterBottom color="primary">
        Recruiter Dashboard - Hire Top Talent
      </Typography>
      <Typography variant="body1" color="textSecondary" paragraph>
        Manage job postings, review candidates, and leverage AI-powered matching
      </Typography>

      {/* Recruiter Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="My Active Jobs"
            value={5}
            icon={<Work />}
            color="#1976d2"
            subtitle="8 total posted"
            trend="+2 this week"
            onClick={() => navigate('/jobs')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Applications"
            value={47}
            icon={<PersonAdd />}
            color="#388e3c"
            subtitle="Pending review"
            trend="+12 today"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="AI Matches"
            value={23}
            icon={<Star />}
            color="#f57c00"
            subtitle="High-score candidates"
            trend="85% avg match"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Interviews"
            value={8}
            icon={<Schedule />}
            color="#7b1fa2"
            subtitle="Scheduled this week"
            trend="6 pending"
          />
        </Grid>
      </Grid>

      {/* Recruiter-specific content */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6">Top AI-Matched Candidates</Typography>
              <Button variant="contained" startIcon={<Search />}>
                View All Candidates
              </Button>
            </Box>

            <List>
              <ListItem sx={{ bgcolor: 'action.hover', mb: 1, borderRadius: 1 }}>
                <Avatar sx={{ mr: 2, bgcolor: 'success.main' }}>AS</Avatar>
                <ListItemText
                  primary={
                    <Box display="flex" alignItems="center">
                      <Typography variant="subtitle1">Anita Sharma</Typography>
                      <Chip label="98% Match" color="success" size="small" sx={{ ml: 2 }} />
                    </Box>
                  }
                  secondary="Senior React Developer • 6 years exp • Available immediately"
                />
                <Box>
                  <Button variant="outlined" size="small" sx={{ mr: 1 }}>
                    View Profile
                  </Button>
                  <Button variant="contained" size="small">
                    Schedule Interview
                  </Button>
                </Box>
              </ListItem>

              <ListItem sx={{ bgcolor: 'action.hover', mb: 1, borderRadius: 1 }}>
                <Avatar sx={{ mr: 2, bgcolor: 'warning.main' }}>RG</Avatar>
                <ListItemText
                  primary={
                    <Box display="flex" alignItems="center">
                      <Typography variant="subtitle1">Rohan Gupta</Typography>
                      <Chip label="94% Match" color="warning" size="small" sx={{ ml: 2 }} />
                    </Box>
                  }
                  secondary="Full Stack Engineer • 4 years exp • Node.js, MongoDB expert"
                />
                <Box>
                  <Button variant="outlined" size="small" sx={{ mr: 1 }}>
                    View Profile
                  </Button>
                  <Button variant="contained" size="small">
                    Schedule Interview
                  </Button>
                </Box>
              </ListItem>

              <ListItem sx={{ bgcolor: 'action.hover', mb: 1, borderRadius: 1 }}>
                <Avatar sx={{ mr: 2, bgcolor: 'info.main' }}>PK</Avatar>
                <ListItemText
                  primary={
                    <Box display="flex" alignItems="center">
                      <Typography variant="subtitle1">Priya Kumar</Typography>
                      <Chip label="91% Match" color="info" size="small" sx={{ ml: 2 }} />
                    </Box>
                  }
                  secondary="DevOps Engineer • 5 years exp • AWS, Docker, Kubernetes"
                />
                <Box>
                  <Button variant="outlined" size="small" sx={{ mr: 1 }}>
                    View Profile
                  </Button>
                  <Button variant="contained" size="small">
                    Schedule Interview
                  </Button>
                </Box>
              </ListItem>
            </List>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>Quick Actions</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Button 
                  variant="contained" 
                  fullWidth 
                  startIcon={<Work />}
                  onClick={() => navigate('/jobs')}
                >
                  Post New Job
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Button variant="outlined" fullWidth startIcon={<Search />}>
                  Search Candidates
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Button variant="outlined" fullWidth startIcon={<Analytics />}>
                  AI Matching Report
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Button variant="outlined" fullWidth startIcon={<Schedule />}>
                  Interview Calendar
                </Button>
              </Grid>
            </Grid>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Hiring Pipeline</Typography>
            <Box mb={2}>
              <Typography variant="body2" color="textSecondary">Applications: 47</Typography>
              <LinearProgress variant="determinate" value={75} sx={{ mt: 1 }} />
            </Box>
            <Box mb={2}>
              <Typography variant="body2" color="textSecondary">Screening: 23</Typography>
              <LinearProgress variant="determinate" value={48} sx={{ mt: 1 }} />
            </Box>
            <Box mb={2}>
              <Typography variant="body2" color="textSecondary">Interviews: 8</Typography>
              <LinearProgress variant="determinate" value={15} sx={{ mt: 1 }} />
            </Box>
            <Box>
              <Typography variant="body2" color="textSecondary">Offers: 2</Typography>
              <LinearProgress variant="determinate" value={4} sx={{ mt: 1 }} />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

const CandidateDashboard = ({ analytics }) => {
  const navigate = useNavigate();

  return (
    <>
      <Typography variant="h4" gutterBottom color="secondary">
        Candidate Dashboard - Find Your Dream Job
      </Typography>
      <Typography variant="body1" color="textSecondary" paragraph>
        Discover opportunities, track applications, and leverage AI to find the perfect match
      </Typography>

      {/* Candidate Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Profile Score"
            value="87%"
            icon={<Star />}
            color="#e91e63"
            subtitle="Above average"
            trend="+5% this month"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Applications"
            value={12}
            icon={<Work />}
            color="#1976d2"
            subtitle="3 pending responses"
            trend="+2 this week"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Job Matches"
            value={28}
            icon={<Assessment />}
            color="#388e3c"
            subtitle="AI recommendations"
            trend="7 new today"
            onClick={() => navigate('/jobs')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Profile Views"
            value={156}
            icon={<People />}
            color="#f57c00"
            subtitle="This month"
            trend="+23% vs last month"
          />
        </Grid>
      </Grid>

      {/* Candidate-specific content */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6">Recommended Jobs for You</Typography>
              <Button variant="contained" startIcon={<Search />} onClick={() => navigate('/jobs')}>
                View All Jobs
              </Button>
            </Box>

            <List>
              <ListItem sx={{ bgcolor: 'action.hover', mb: 2, borderRadius: 1, flexDirection: 'column', alignItems: 'stretch' }}>
                <Box display="flex" width="100%" alignItems="center">
                  <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}><Business /></Avatar>
                  <Box flexGrow={1}>
                    <Box display="flex" alignItems="center" mb={1}>
                      <Typography variant="h6">Senior Frontend Developer</Typography>
                      <Chip label="95% Match" color="success" size="small" sx={{ ml: 2 }} />
                    </Box>
                    <Typography variant="body2" color="textSecondary">
                      TechCorp Solutions • Bangalore • ₹12-18 LPA
                    </Typography>
                    <Box display="flex" gap={1} mt={1}>
                      <Chip label="React.js" size="small" variant="outlined" />
                      <Chip label="TypeScript" size="small" variant="outlined" />
                      <Chip label="Redux" size="small" variant="outlined" />
                    </Box>
                  </Box>
                  <Box>
                    <Button variant="contained" size="small">
                      Apply Now
                    </Button>
                  </Box>
                </Box>
              </ListItem>

              <ListItem sx={{ bgcolor: 'action.hover', mb: 2, borderRadius: 1, flexDirection: 'column', alignItems: 'stretch' }}>
                <Box display="flex" width="100%" alignItems="center">
                  <Avatar sx={{ mr: 2, bgcolor: 'secondary.main' }}><School /></Avatar>
                  <Box flexGrow={1}>
                    <Box display="flex" alignItems="center" mb={1}>
                      <Typography variant="h6">Full Stack Engineer</Typography>
                      <Chip label="92% Match" color="warning" size="small" sx={{ ml: 2 }} />
                    </Box>
                    <Typography variant="body2" color="textSecondary">
                      InnovateTech • Mumbai • ₹10-15 LPA
                    </Typography>
                    <Box display="flex" gap={1} mt={1}>
                      <Chip label="Node.js" size="small" variant="outlined" />
                      <Chip label="MongoDB" size="small" variant="outlined" />
                      <Chip label="AWS" size="small" variant="outlined" />
                    </Box>
                  </Box>
                  <Box>
                    <Button variant="contained" size="small">
                      Apply Now
                    </Button>
                  </Box>
                </Box>
              </ListItem>

              <ListItem sx={{ bgcolor: 'action.hover', mb: 2, borderRadius: 1, flexDirection: 'column', alignItems: 'stretch' }}>
                <Box display="flex" width="100%" alignItems="center">
                  <Avatar sx={{ mr: 2, bgcolor: 'warning.main' }}><LocationOn /></Avatar>
                  <Box flexGrow={1}>
                    <Box display="flex" alignItems="center" mb={1}>
                      <Typography variant="h6">React Developer</Typography>
                      <Chip label="89% Match" color="info" size="small" sx={{ ml: 2 }} />
                    </Box>
                    <Typography variant="body2" color="textSecondary">
                      StartupHub • Remote • ₹8-12 LPA
                    </Typography>
                    <Box display="flex" gap={1} mt={1}>
                      <Chip label="React" size="small" variant="outlined" />
                      <Chip label="JavaScript" size="small" variant="outlined" />
                      <Chip label="CSS3" size="small" variant="outlined" />
                    </Box>
                  </Box>
                  <Box>
                    <Button variant="outlined" size="small" sx={{ mr: 1 }}>
                      Save
                    </Button>
                    <Button variant="contained" size="small">
                      Apply Now
                    </Button>
                  </Box>
                </Box>
              </ListItem>
            </List>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Application Status</Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Job Title</TableCell>
                    <TableCell>Company</TableCell>
                    <TableCell>Applied Date</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow>
                    <TableCell>Senior React Developer</TableCell>
                    <TableCell>TechCorp</TableCell>
                    <TableCell>2 days ago</TableCell>
                    <TableCell>
                      <Chip label="Interview Scheduled" color="success" size="small" />
                    </TableCell>
                    <TableCell>
                      <Button size="small" variant="outlined">View Details</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Full Stack Developer</TableCell>
                    <TableCell>InnovateHub</TableCell>
                    <TableCell>5 days ago</TableCell>
                    <TableCell>
                      <Chip label="Under Review" color="warning" size="small" />
                    </TableCell>
                    <TableCell>
                      <Button size="small" variant="outlined">View Details</Button>
                    </TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell>Frontend Engineer</TableCell>
                    <TableCell>StartupXYZ</TableCell>
                    <TableCell>1 week ago</TableCell>
                    <TableCell>
                      <Chip label="Application Sent" color="info" size="small" />
                    </TableCell>
                    <TableCell>
                      <Button size="small" variant="outlined">View Details</Button>
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>Profile Completion</Typography>
            <Box mb={2}>
              <Typography variant="body2" gutterBottom>87% Complete</Typography>
              <LinearProgress variant="determinate" value={87} sx={{ mb: 2 }} />
            </Box>
            <Typography variant="body2" color="textSecondary" gutterBottom>
              Complete your profile to get better job matches
            </Typography>
            <List dense>
              <ListItem>
                <ListItemIcon><CheckCircle color="success" fontSize="small" /></ListItemIcon>
                <ListItemText primary="Basic Info" secondary="Complete" />
              </ListItem>
              <ListItem>
                <ListItemIcon><CheckCircle color="success" fontSize="small" /></ListItemIcon>
                <ListItemText primary="Work Experience" secondary="Complete" />
              </ListItem>
              <ListItem>
                <ListItemIcon><Schedule color="warning" fontSize="small" /></ListItemIcon>
                <ListItemText primary="Skills Assessment" secondary="Pending" />
              </ListItem>
            </List>
            <Button variant="contained" fullWidth sx={{ mt: 2 }}>
              Complete Profile
            </Button>
          </Paper>

          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>Quick Actions</Typography>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Button 
                  variant="contained" 
                  fullWidth 
                  startIcon={<Upload />}
                >
                  Update Resume
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Button variant="outlined" fullWidth startIcon={<Search />}>
                  Browse Jobs
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Button variant="outlined" fullWidth startIcon={<Star />}>
                  Skill Assessment
                </Button>
              </Grid>
              <Grid item xs={12}>
                <Button variant="outlined" fullWidth startIcon={<Analytics />}>
                  Career Insights
                </Button>
              </Grid>
            </Grid>
          </Paper>

          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>Your Skills</Typography>
            <Box display="flex" flexWrap="wrap" gap={1}>
              <Chip label="JavaScript" color="primary" />
              <Chip label="React.js" color="primary" />
              <Chip label="Node.js" color="secondary" />
              <Chip label="MongoDB" color="secondary" />
              <Chip label="HTML/CSS" color="info" />
              <Chip label="Git" color="info" />
            </Box>
            <Button variant="text" fullWidth sx={{ mt: 2 }}>
              + Add Skills
            </Button>
          </Paper>
        </Grid>
      </Grid>
    </>
  );
};

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      setLoading(true);
      // Try to load real analytics, but don't fail if it doesn't work
      const response = await axios.get('/api/analytics/dashboard');
      setAnalytics(response.data);
    } catch (err) {
      // Use mock data if API fails
      setAnalytics({
        totalJobs: 25,
        activeJobs: 18,
        totalApplications: 340,
        totalCandidates: 128,
        totalRecruiters: 8,
        averageMatchingScore: 73.5
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading your personalized dashboard...
        </Typography>
      </Container>
    );
  }

  const renderRoleSpecificDashboard = () => {
    switch (user?.role) {
      case 'ADMIN':
        return <AdminDashboard analytics={analytics} />;
      case 'RECRUITER':
        return <RecruiterDashboard analytics={analytics} />;
      case 'CANDIDATE':
        return <CandidateDashboard analytics={analytics} />;
      default:
        return <CandidateDashboard analytics={analytics} />;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {renderRoleSpecificDashboard()}
    </Container>
  );
};

export default Dashboard;