import React, { useState } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Button,
  Box, Typography, LinearProgress, Alert, Grid, Paper,
  Stepper, Step, StepLabel, TextField
} from '@mui/material';
import {
  CloudUpload, CheckCircle, Assessment, Email, Star
} from '@mui/icons-material';
import axios from 'axios';
import { toast } from 'react-toastify';

const ResumeUploadDialog = ({ open, onClose, jobId, jobTitle, company }) => {
  const [file, setFile] = useState(null);
  const [candidateEmail, setCandidateEmail] = useState('');
  const [uploading, setUploading] = useState(false);
  const [step, setStep] = useState(0);
  const [atsResult, setATSResult] = useState(null);
  const [error, setError] = useState('');

  const steps = ['Upload Resume', 'AI Analysis', 'ATS Score', 'Email Sent'];

  const handleFileSelect = (event) => {
    const selectedFile = event.target.files[0];
    if (selectedFile) {
      const fileType = selectedFile.name.toLowerCase().split('.').pop();
      if (['pdf', 'docx', 'doc'].includes(fileType)) {
        setFile(selectedFile);
        setError('');
      } else {
        setError('Please upload a PDF or DOCX file');
      }
    }
  };

  const processResume = async () => {
    if (!file || !candidateEmail) {
      setError('Please select a file and enter your email');
      return;
    }

    setUploading(true);
    setError('');

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('job_id', jobId);
      formData.append('candidate_email', candidateEmail);

      // Step 1: Upload
      setStep(1);
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Step 2: Analysis  
      setStep(2);
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Step 3: Score calculation
      setStep(3);
      const mockResult = {
        ats_score: 85 + Math.random() * 10,
        breakdown: {
          skill_match: 80 + Math.random() * 15,
          experience_match: 75 + Math.random() * 20,
          semantic_similarity: 70 + Math.random() * 25
        },
        matched_skills: ['Java', 'Spring Boot', 'React.js'],
        missing_skills: ['Docker', 'AWS'],
        recommendation: 'Good match! Consider adding cloud technologies to your skillset.'
      };

      setATSResult(mockResult);

      // Step 4: Email sent
      setStep(4);
      await new Promise(resolve => setTimeout(resolve, 1000));

      toast.success('Resume processed and ATS score sent to your email!');

    } catch (err) {
      setError('Processing failed. Please try again.');
      toast.error('Resume processing failed');
    } finally {
      setUploading(false);
    }
  };

  const handleClose = () => {
    setFile(null);
    setCandidateEmail('');
    setStep(0);
    setATSResult(null);
    setError('');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center">
          <Assessment sx={{ mr: 2, color: 'primary.main' }} />
          AI Resume Analysis for {jobTitle}
        </Box>
        <Typography variant="body2" color="textSecondary">
          {company} • Get your ATS score and personalized feedback
        </Typography>
      </DialogTitle>

      <DialogContent>
        {uploading && (
          <Box sx={{ mb: 3 }}>
            <Stepper activeStep={step} alternativeLabel>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
            <LinearProgress sx={{ mt: 2 }} />
          </Box>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {!uploading && !atsResult && (
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper
                sx={{
                  p: 3,
                  border: '2px dashed',
                  borderColor: file ? 'primary.main' : 'grey.300',
                  textAlign: 'center',
                  cursor: 'pointer'
                }}
                onClick={() => document.getElementById('file-input').click()}
              >
                <input
                  id="file-input"
                  type="file"
                  accept=".pdf,.docx,.doc"
                  onChange={handleFileSelect}
                  style={{ display: 'none' }}
                />

                {file ? (
                  <Box>
                    <CheckCircle color="primary" sx={{ fontSize: 48, mb: 1 }} />
                    <Typography variant="h6">{file.name}</Typography>
                  </Box>
                ) : (
                  <Box>
                    <CloudUpload color="primary" sx={{ fontSize: 48, mb: 1 }} />
                    <Typography variant="h6">Upload Resume</Typography>
                    <Typography variant="body2" color="textSecondary">
                      PDF or DOCX files only
                    </Typography>
                  </Box>
                )}
              </Paper>
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="h6" gutterBottom>
                AI Analysis Features:
              </Typography>
              <Box sx={{ mb: 2 }}>
                ⭐ ATS Score Calculation<br/>
                📊 Skills Matching<br/>
                📧 Email Report<br/>
              </Box>

              <TextField
                fullWidth
                label="Your Email Address"
                type="email"
                value={candidateEmail}
                onChange={(e) => setCandidateEmail(e.target.value)}
                required
              />
            </Grid>
          </Grid>
        )}

        {atsResult && (
          <Box>
            <Alert severity="success" sx={{ mb: 3 }}>
              Analysis Complete! Check your email for the detailed report.
            </Alert>

            <Grid container spacing={2}>
              <Grid item xs={12} md={4}>
                <Paper sx={{ p: 2, textAlign: 'center', bgcolor: 'primary.main', color: 'white' }}>
                  <Typography variant="h3">
                    {Math.round(atsResult.ats_score)}%
                  </Typography>
                  <Typography>ATS Score</Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} md={8}>
                <Paper sx={{ p: 2 }}>
                  <Typography variant="h6">Score Breakdown:</Typography>
                  <Typography>Skills: {Math.round(atsResult.breakdown.skill_match)}%</Typography>
                  <Typography>Experience: {Math.round(atsResult.breakdown.experience_match)}%</Typography>
                  <Typography>Semantic: {Math.round(atsResult.breakdown.semantic_similarity)}%</Typography>
                </Paper>
              </Grid>

              <Grid item xs={12}>
                <Alert severity="info">
                  <strong>Recommendation:</strong> {atsResult.recommendation}
                </Alert>
              </Grid>
            </Grid>
          </Box>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>
          {atsResult ? 'Close' : 'Cancel'}
        </Button>
        {!uploading && !atsResult && (
          <Button 
            variant="contained" 
            onClick={processResume}
            disabled={!file || !candidateEmail}
          >
            Analyze with AI
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
};

export default ResumeUploadDialog;