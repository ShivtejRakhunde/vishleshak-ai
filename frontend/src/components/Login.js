import React, { useState } from 'react';
import {
  Container, Paper, TextField, Button, Typography, Box, Alert,
  Card, CardContent, Grid, Chip
} from '@mui/material';
import { Person, Security, Work } from '@mui/icons-material';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(formData.username, formData.password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
    setLoading(false);
  };

  const handleDemoLogin = (username, password) => {
    setFormData({ username, password });
  };

  return (
    <Container maxWidth="md" sx={{ mt: 8 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 4, textAlign: 'center' }}>
            <Typography variant="h3" gutterBottom color="primary" fontWeight="bold">
              🚀 Vishleshak AI
            </Typography>
            <Typography variant="h6" gutterBottom color="textSecondary">
              AI-Powered Resume Screening Platform
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit}>
              <TextField
                fullWidth margin="normal" label="Username" required
                value={formData.username}
                onChange={(e) => setFormData({...formData, username: e.target.value})}
              />
              <TextField
                fullWidth margin="normal" label="Password" type="password" required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
              <Button type="submit" fullWidth variant="contained" size="large"
                      sx={{ mt: 3 }} disabled={loading}>
                {loading ? 'Signing In...' : 'Sign In'}
              </Button>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant="h6" gutterBottom>Demo Accounts</Typography>

          <Card sx={{ mb: 2, cursor: 'pointer' }}
                onClick={() => handleDemoLogin('admin', 'password')}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Security color="error" />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6">Administrator</Typography>
                  <Typography variant="body2" color="textSecondary">
                    admin / password
                  </Typography>
                </Box>
                <Chip label="ADMIN" color="error" size="small" />
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ mb: 2, cursor: 'pointer' }}
                onClick={() => handleDemoLogin('recruiter1', 'password')}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Work color="primary" />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6">Recruiter</Typography>
                  <Typography variant="body2" color="textSecondary">
                    recruiter1 / password
                  </Typography>
                </Box>
                <Chip label="RECRUITER" color="primary" size="small" />
              </Box>
            </CardContent>
          </Card>

          <Card sx={{ cursor: 'pointer' }}
                onClick={() => handleDemoLogin('candidate1', 'password')}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Person color="secondary" />
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6">Job Candidate</Typography>
                  <Typography variant="body2" color="textSecondary">
                    candidate1 / password
                  </Typography>
                </Box>
                <Chip label="CANDIDATE" color="secondary" size="small" />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Login;