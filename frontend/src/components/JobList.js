import React, { useState, useEffect } from 'react';
import {
  Container, Grid, Card, CardContent, Typography, Box, Chip, Button,
  TextField, InputAdornment, Alert, CircularProgress, Paper, Divider,
  Avatar, Dialog, DialogTitle, DialogContent, DialogActions, List,
  ListItem, ListItemText, FormControl, InputLabel, Select, MenuItem,
  Tabs, Tab, Fab, Slider, Switch, FormControlLabel
} from '@mui/material';
import {
  Search, LocationOn, Business, Schedule, Work, BookmarkBorder,
  Bookmark, FilterList, Sort, Add, Star, TrendingUp, MonetizationOn,
  AccessTime, Group, CheckCircle, Send
} from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

// Add import at top:
import ResumeUploadDialog from './ResumeUploadDialog';
import { CloudUpload } from '@mui/icons-material';

// Add state variables:
const [resumeDialogOpen, setResumeDialogOpen] = useState(false);
const [selectedJob, setSelectedJob] = useState(null);

// Replace "Apply Now" button in JobCard with:
{userRole === 'CANDIDATE' && (
  <Button
    variant="contained"
    startIcon={<CloudUpload />}
    onClick={() => {
      setSelectedJob(job);
      setResumeDialogOpen(true);
    }}
    fullWidth
  >
    Apply with Resume
  </Button>
)}

// Add dialog at end of component:
{selectedJob && (
  <ResumeUploadDialog
    open={resumeDialogOpen}
    onClose={() => {
      setResumeDialogOpen(false);
      setSelectedJob(null);
    }}
    jobId={selectedJob.id}
    jobTitle={selectedJob.title}
    company={selectedJob.company}
  />
)}


const JobCard = ({ job, userRole, onApply, onSave, isSaved }) => {
  const [applying, setApplying] = useState(false);

  const formatSalary = (min, max) => {
    if (!min || !max) return 'Salary not specified';
    const formatAmount = (amount) => {
      if (amount >= 100000) {
        return `${(amount / 100000).toFixed(1)}L`;
      }
      return `${(amount / 1000)}K`;
    };
    return `₹${formatAmount(min)} - ₹${formatAmount(max)}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) return 'Yesterday';
    if (diffDays <= 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const handleApply = async () => {
    setApplying(true);
    try {
      await onApply(job.id);
      toast.success(`Applied to ${job.title} successfully!`);
    } catch (error) {
      toast.error('Failed to apply for job');
    } finally {
      setApplying(false);
    }
  };

  const getMatchScore = () => {
    // Simulate AI matching score
    return Math.floor(Math.random() * 30) + 70; // 70-99%
  };

  return (
    <Card sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      position: 'relative',
      '&:hover': { 
        boxShadow: 6,
        transform: 'translateY(-2px)',
        transition: 'all 0.3s ease'
      }
    }}>
      {userRole === 'CANDIDATE' && (
        <Box sx={{ position: 'absolute', top: 10, right: 10, zIndex: 1 }}>
          <Chip 
            label={`${getMatchScore()}% Match`} 
            color={getMatchScore() >= 85 ? 'success' : getMatchScore() >= 75 ? 'warning' : 'info'}
            size="small"
            icon={<Star />}
          />
        </Box>
      )}

      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Box display="flex" alignItems="center" mb={2}>
          <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
            {job.company.charAt(0)}
          </Avatar>
          <Box>
            <Typography variant="h6" gutterBottom sx={{ mb: 0 }}>
              {job.title}
            </Typography>
            <Box display="flex" alignItems="center" gap={1}>
              <Business fontSize="small" color="action" />
              <Typography variant="body2" color="textSecondary">
                {job.company}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Box display="flex" alignItems="center" gap={1} mb={2}>
          <LocationOn fontSize="small" color="action" />
          <Typography variant="body2" color="textSecondary">
            {job.location}
          </Typography>
          <Divider orientation="vertical" flexItem />
          <MonetizationOn fontSize="small" color="action" />
          <Typography variant="body2" color="primary" fontWeight="bold">
            {formatSalary(job.minSalary, job.maxSalary)}
          </Typography>
        </Box>

        <Typography variant="body2" paragraph sx={{ 
          display: '-webkit-box',
          WebkitLineClamp: 3,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden'
        }}>
          {job.description}
        </Typography>

        <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
          <Chip 
            size="small" 
            label={job.jobType || 'Full Time'} 
            variant="outlined" 
            color="primary" 
          />
          <Chip 
            size="small" 
            label={job.experienceLevel || 'Mid Level'} 
            variant="outlined" 
            color="secondary" 
          />
          {job.isRemote && (
            <Chip size="small" label="Remote" variant="outlined" color="info" />
          )}
        </Box>

        {job.skills && job.skills.length > 0 && (
          <Box mb={2}>
            <Typography variant="caption" color="textSecondary" gutterBottom display="block">
              Skills Required:
            </Typography>
            <Box display="flex" flexWrap="wrap" gap={0.5}>
              {job.skills.slice(0, 4).map((skill, index) => (
                <Chip 
                  key={index}
                  size="small" 
                  label={skill} 
                  variant="outlined" 
                />
              ))}
              {job.skills.length > 4 && (
                <Chip 
                  size="small" 
                  label={`+${job.skills.length - 4} more`} 
                  variant="outlined" 
                />
              )}
            </Box>
          </Box>
        )}

        <Box display="flex" alignItems="center" justify="space-between" gap={1} mb={2}>
          <Box display="flex" alignItems="center" gap={1}>
            <AccessTime fontSize="small" color="action" />
            <Typography variant="caption" color="textSecondary">
              {formatDate(job.createdAt)}
            </Typography>
          </Box>
          {job.applicationsCount > 0 && (
            <Box display="flex" alignItems="center" gap={1}>
              <Group fontSize="small" color="action" />
              <Typography variant="caption" color="textSecondary">
                {job.applicationsCount} applicants
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>

      <Box sx={{ p: 2, pt: 0 }}>
        {userRole === 'CANDIDATE' ? (
          <Box display="flex" gap={1}>
            <Button
              variant="outlined"
              size="small"
              startIcon={isSaved ? <Bookmark /> : <BookmarkBorder />}
              onClick={() => onSave(job.id)}
              sx={{ minWidth: '80px' }}
            >
              {isSaved ? 'Saved' : 'Save'}
            </Button>
            <Button
              variant="contained"
              fullWidth
              startIcon={applying ? <CircularProgress size={16} /> : <Send />}
              onClick={handleApply}
              disabled={applying}
            >
              {applying ? 'Applying...' : 'Apply Now'}
            </Button>
          </Box>
        ) : userRole === 'RECRUITER' ? (
          <Box display="flex" gap={1}>
            <Button variant="outlined" size="small">
              Edit Job
            </Button>
            <Button variant="contained" size="small" startIcon={<Group />}>
              View Applicants ({job.applicationsCount || 0})
            </Button>
          </Box>
        ) : (
          <Button
            variant="contained"
            fullWidth
            startIcon={<Work />}
          >
            View Details
          </Button>
        )}
      </Box>
    </Card>
  );
};

const JobFilters = ({ filters, onFiltersChange }) => {
  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        <FilterList sx={{ mr: 1, verticalAlign: 'middle' }} />
        Filter Jobs
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel>Job Type</InputLabel>
            <Select
              value={filters.jobType}
              label="Job Type"
              onChange={(e) => onFiltersChange({ ...filters, jobType: e.target.value })}
            >
              <MenuItem value="">All Types</MenuItem>
              <MenuItem value="FULL_TIME">Full Time</MenuItem>
              <MenuItem value="PART_TIME">Part Time</MenuItem>
              <MenuItem value="CONTRACT">Contract</MenuItem>
              <MenuItem value="INTERNSHIP">Internship</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel>Experience Level</InputLabel>
            <Select
              value={filters.experienceLevel}
              label="Experience Level"
              onChange={(e) => onFiltersChange({ ...filters, experienceLevel: e.target.value })}
            >
              <MenuItem value="">All Levels</MenuItem>
              <MenuItem value="JUNIOR">Junior (0-2 years)</MenuItem>
              <MenuItem value="MID">Mid (3-5 years)</MenuItem>
              <MenuItem value="SENIOR">Senior (6+ years)</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel>Location</InputLabel>
            <Select
              value={filters.location}
              label="Location"
              onChange={(e) => onFiltersChange({ ...filters, location: e.target.value })}
            >
              <MenuItem value="">All Locations</MenuItem>
              <MenuItem value="Bangalore">Bangalore</MenuItem>
              <MenuItem value="Mumbai">Mumbai</MenuItem>
              <MenuItem value="Pune">Pune</MenuItem>
              <MenuItem value="Hyderabad">Hyderabad</MenuItem>
              <MenuItem value="Chennai">Chennai</MenuItem>
              <MenuItem value="Remote">Remote</MenuItem>
            </Select>
          </FormControl>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <FormControlLabel
            control={
              <Switch
                checked={filters.remoteOnly}
                onChange={(e) => onFiltersChange({ ...filters, remoteOnly: e.target.checked })}
              />
            }
            label="Remote Only"
          />
        </Grid>

        <Grid item xs={12}>
          <Typography gutterBottom>Salary Range (LPA)</Typography>
          <Slider
            value={filters.salaryRange}
            onChange={(e, newValue) => onFiltersChange({ ...filters, salaryRange: newValue })}
            valueLabelDisplay="auto"
            min={0}
            max={50}
            marks={[
              { value: 0, label: '0L' },
              { value: 10, label: '10L' },
              { value: 20, label: '20L' },
              { value: 30, label: '30L' },
              { value: 50, label: '50L+' }
            ]}
          />
        </Grid>
      </Grid>
    </Paper>
  );
};

const CreateJobDialog = ({ open, onClose, onSubmit }) => {
  const [jobData, setJobData] = useState({
    title: '',
    company: '',
    location: '',
    jobType: 'FULL_TIME',
    experienceLevel: 'MID',
    minSalary: '',
    maxSalary: '',
    description: '',
    requirements: '',
    skills: ''
  });

  const handleSubmit = () => {
    const formattedJob = {
      ...jobData,
      skills: jobData.skills.split(',').map(s => s.trim()).filter(s => s),
      minSalary: parseInt(jobData.minSalary) * 100000,
      maxSalary: parseInt(jobData.maxSalary) * 100000
    };
    onSubmit(formattedJob);
    setJobData({
      title: '', company: '', location: '', jobType: 'FULL_TIME',
      experienceLevel: 'MID', minSalary: '', maxSalary: '', 
      description: '', requirements: '', skills: ''
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>Post New Job</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Job Title"
              value={jobData.title}
              onChange={(e) => setJobData({ ...jobData, title: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Company"
              value={jobData.company}
              onChange={(e) => setJobData({ ...jobData, company: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Location"
              value={jobData.location}
              onChange={(e) => setJobData({ ...jobData, location: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControl fullWidth>
              <InputLabel>Job Type</InputLabel>
              <Select
                value={jobData.jobType}
                label="Job Type"
                onChange={(e) => setJobData({ ...jobData, jobType: e.target.value })}
              >
                <MenuItem value="FULL_TIME">Full Time</MenuItem>
                <MenuItem value="PART_TIME">Part Time</MenuItem>
                <MenuItem value="CONTRACT">Contract</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Min Salary (LPA)"
              type="number"
              value={jobData.minSalary}
              onChange={(e) => setJobData({ ...jobData, minSalary: e.target.value })}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <TextField
              fullWidth
              label="Max Salary (LPA)"
              type="number"
              value={jobData.maxSalary}
              onChange={(e) => setJobData({ ...jobData, maxSalary: e.target.value })}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Skills (comma separated)"
              value={jobData.skills}
              onChange={(e) => setJobData({ ...jobData, skills: e.target.value })}
              placeholder="React, Node.js, MongoDB, AWS"
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Job Description"
              value={jobData.description}
              onChange={(e) => setJobData({ ...jobData, description: e.target.value })}
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Requirements"
              value={jobData.requirements}
              onChange={(e) => setJobData({ ...jobData, requirements: e.target.value })}
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">Post Job</Button>
      </DialogActions>
    </Dialog>
  );
};

const JobList = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [stats, setStats] = useState(null);
  const [savedJobs, setSavedJobs] = useState([]);
  const [createJobOpen, setCreateJobOpen] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [sortBy, setSortBy] = useState('newest');
  const [filters, setFilters] = useState({
    jobType: '',
    experienceLevel: '',
    location: '',
    remoteOnly: false,
    salaryRange: [0, 50]
  });

  const { user } = useAuth();

  useEffect(() => {
    loadJobs();
    loadStats();
  }, []);

  useEffect(() => {
    applyFiltersAndSearch();
  }, [jobs, searchTerm, filters, sortBy]);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/jobs');
      setJobs(response.data);
    } catch (err) {
      setError('Failed to load jobs');
      toast.error('Failed to load jobs');
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    try {
      const response = await axios.get('/api/jobs/stats');
      setStats(response.data);
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  };

  const applyFiltersAndSearch = () => {
    let filtered = [...jobs];

    // Apply search
    if (searchTerm) {
      filtered = filtered.filter(job =>
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (job.skills && job.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase())))
      );
    }

    // Apply filters
    if (filters.jobType) {
      filtered = filtered.filter(job => job.jobType === filters.jobType);
    }
    if (filters.experienceLevel) {
      filtered = filtered.filter(job => job.experienceLevel === filters.experienceLevel);
    }
    if (filters.location) {
      filtered = filtered.filter(job => job.location === filters.location);
    }
    if (filters.remoteOnly) {
      filtered = filtered.filter(job => job.isRemote || job.location.toLowerCase().includes('remote'));
    }

    // Apply salary range
    filtered = filtered.filter(job => {
      const minSalaryLPA = (job.minSalary || 0) / 100000;
      const maxSalaryLPA = (job.maxSalary || 0) / 100000;
      return maxSalaryLPA >= filters.salaryRange[0] && minSalaryLPA <= filters.salaryRange[1];
    });

    // Apply sorting
    switch (sortBy) {
      case 'newest':
        filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'salary':
        filtered.sort((a, b) => (b.maxSalary || 0) - (a.maxSalary || 0));
        break;
      case 'company':
        filtered.sort((a, b) => a.company.localeCompare(b.company));
        break;
      default:
        break;
    }

    setFilteredJobs(filtered);
  };

  const handleApplyForJob = async (jobId) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true };
  };

  const handleSaveJob = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
    toast.success(
      savedJobs.includes(jobId) ? 'Job removed from saved' : 'Job saved successfully'
    );
  };

  const handleCreateJob = async (jobData) => {
    try {
      const response = await axios.post('/api/jobs', jobData);
      if (response.data.success) {
        toast.success('Job posted successfully!');
        setCreateJobOpen(false);
        loadJobs();
      }
    } catch (error) {
      toast.error('Failed to create job');
    }
  };

  const getJobsByTab = () => {
    if (user?.role !== 'CANDIDATE') return filteredJobs;

    switch (tabValue) {
      case 0: return filteredJobs; // All jobs
      case 1: return filteredJobs.filter(job => savedJobs.includes(job.id)); // Saved
      case 2: return filteredJobs.slice(0, 10); // Applied (mock)
      case 3: return filteredJobs.slice(0, 5); // Recommendations (mock)
      default: return filteredJobs;
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, textAlign: 'center' }}>
        <CircularProgress size={60} />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading job opportunities...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 2, mb: 4 }}>
      {/* Header */}
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box>
          <Typography variant="h4" gutterBottom>
            {user?.role === 'RECRUITER' ? 'Manage Jobs' : 'Job Opportunities'}
          </Typography>
          <Typography variant="body1" color="textSecondary">
            {filteredJobs.length} job{filteredJobs.length !== 1 ? 's' : ''} available
          </Typography>
        </Box>
        {user?.role === 'RECRUITER' && (
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => setCreateJobOpen(true)}
            size="large"
          >
            Post New Job
          </Button>
        )}
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {/* Stats */}
      {stats && (
        <Paper sx={{ p: 2, mb: 3 }}>
          <Grid container spacing={3} textAlign="center">
            <Grid item xs={12} sm={3}>
              <Typography variant="h4" color="primary">{stats.totalJobs}</Typography>
              <Typography variant="body2" color="textSecondary">Total Jobs</Typography>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Typography variant="h4" color="success.main">{stats.activeJobs}</Typography>
              <Typography variant="body2" color="textSecondary">Active Jobs</Typography>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Typography variant="h4" color="warning.main">{stats.totalApplications}</Typography>
              <Typography variant="body2" color="textSecondary">Total Applications</Typography>
            </Grid>
            <Grid item xs={12} sm={3}>
              <Typography variant="h4" color="info.main">73%</Typography>
              <Typography variant="body2" color="textSecondary">Avg Match Score</Typography>
            </Grid>
          </Grid>
        </Paper>
      )}

      {/* Tabs for Candidates */}
      {user?.role === 'CANDIDATE' && (
        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
          <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
            <Tab label={`All Jobs (${filteredJobs.length})`} />
            <Tab label={`Saved (${savedJobs.length})`} />
            <Tab label="Applied (3)" />
            <Tab label="Recommendations" />
          </Tabs>
        </Box>
      )}

      {/* Search and Sort */}
      <Box sx={{ mb: 3 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              placeholder="Search jobs, companies, skills, locations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search />
                  </InputAdornment>
                ),
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                label="Sort By"
                onChange={(e) => setSortBy(e.target.value)}
                startAdornment={<Sort />}
              >
                <MenuItem value="newest">Newest First</MenuItem>
                <MenuItem value="salary">Highest Salary</MenuItem>
                <MenuItem value="company">Company A-Z</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} md={3}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<FilterList />}
            >
              Advanced Filters
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Filters */}
      <JobFilters filters={filters} onFiltersChange={setFilters} />

      {/* Job Cards */}
      {getJobsByTab().length === 0 ? (
        <Box textAlign="center" py={8}>
          <Work sx={{ fontSize: 80, color: 'text.secondary' }} />
          <Typography variant="h6" color="textSecondary" gutterBottom>
            No jobs found
          </Typography>
          <Typography variant="body2" color="textSecondary" paragraph>
            {searchTerm || Object.values(filters).some(f => f && (Array.isArray(f) ? f.length > 0 : true))
              ? 'Try adjusting your search or filters'
              : 'Check back later for new opportunities'
            }
          </Typography>
          {(searchTerm || Object.values(filters).some(f => f && (Array.isArray(f) ? f.length > 0 : true))) && (
            <Button 
              variant="outlined" 
              onClick={() => {
                setSearchTerm('');
                setFilters({
                  jobType: '', experienceLevel: '', location: '',
                  remoteOnly: false, salaryRange: [0, 50]
                });
              }}
            >
              Clear Filters
            </Button>
          )}
        </Box>
      ) : (
        <Grid container spacing={3}>
          {getJobsByTab().map((job) => (
            <Grid item xs={12} md={6} lg={4} key={job.id}>
              <JobCard 
                job={job} 
                userRole={user?.role}
                onApply={handleApplyForJob}
                onSave={handleSaveJob}
                isSaved={savedJobs.includes(job.id)}
              />
            </Grid>
          ))}
        </Grid>
      )}

      {/* Floating Action Button for Candidates */}
      {user?.role === 'CANDIDATE' && (
        <Fab
          color="primary"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          onClick={() => setSearchTerm('')}
        >
          <TrendingUp />
        </Fab>
      )}

      {/* Create Job Dialog */}
      <CreateJobDialog
        open={createJobOpen}
        onClose={() => setCreateJobOpen(false)}
        onSubmit={handleCreateJob}
      />
    </Container>
  );
};

export default JobList;