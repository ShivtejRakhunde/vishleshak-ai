import os
import re
import json
import smtplib
import logging
from datetime import datetime
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import Flask, jsonify, request
from flask_cors import CORS
import time
import random
import hashlib
import math

app = Flask(__name__)
CORS(app)

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class ResumeParser:
    def __init__(self):
        self.skills_database = [
            'Python', 'Java', 'JavaScript', 'React.js', 'Node.js', 'Spring Boot',
            'AWS', 'Docker', 'MySQL', 'MongoDB', 'Git', 'HTML', 'CSS', 'TypeScript',
            'Angular', 'Vue.js', 'Express.js', 'Django', 'Flask', 'PostgreSQL',
            'Redis', 'Kubernetes', 'Jenkins', 'Microservices', 'REST APIs'
        ]

    def parse_resume(self, file_content, filename):
        """Parse resume and extract information"""
        try:
            # Simulate text extraction (in production, use PyPDF2 or python-docx)
            extracted_text = self.simulate_text_extraction(filename)

            # Extract structured data
            skills = self.extract_skills(extracted_text)
            experience = self.extract_experience(extracted_text)
            contact_info = self.extract_contact_info(extracted_text)

            return {
                'resume_id': hashlib.md5(f"{filename}{datetime.now()}".encode()).hexdigest()[:12],
                'filename': filename,
                'extracted_text': extracted_text,
                'skills': skills,
                'experience_years': experience,
                'contact_info': contact_info,
                'parsed_at': datetime.now().isoformat()
            }
        except Exception as e:
            return {'error': f'Failed to parse resume: {str(e)}'}

    def simulate_text_extraction(self, filename):
        """Simulate resume text for demo"""
        return """
        JOHN DOE
        Senior Software Engineer
        Email: john.doe@email.com | Phone: +91-9876543210

        SKILLS: Java, Spring Boot, React.js, AWS, Docker, MySQL, Git
        EXPERIENCE: 6+ years of software development experience

        WORK EXPERIENCE:
        Senior Software Engineer at TechCorp (2020-Present)
        - Developed microservices using Spring Boot
        - Built frontend with React.js and TypeScript
        - Deployed applications on AWS cloud platform

        Software Engineer at StartupXYZ (2018-2020)
        - Created REST APIs using Java Spring framework
        - Worked with MySQL and PostgreSQL databases
        """

    def extract_skills(self, text):
        """Extract skills from resume text"""
        found_skills = []
        text_lower = text.lower()

        for skill in self.skills_database:
            if skill.lower() in text_lower:
                found_skills.append(skill)

        return found_skills

    def extract_experience(self, text):
        """Extract years of experience"""
        patterns = [
            r'(\d+)[\+\s]*years?\s+(?:of\s+)?experience',
            r'(\d+)[\+\s]*yrs?\s+(?:of\s+)?experience'
        ]

        for pattern in patterns:
            match = re.search(pattern, text, re.IGNORECASE)
            if match:
                return int(match.group(1))

        return random.randint(3, 8)  # Default for demo

    def extract_contact_info(self, text):
        """Extract contact information"""
        contact_info = {}

        # Email
        email_match = re.search(r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b', text)
        if email_match:
            contact_info['email'] = email_match.group()

        # Phone
        phone_match = re.search(r'\+?\d{1,3}[-\s]?\(?\d{3,4}\)?[-\s]?\d{3,4}[-\s]?\d{3,4}', text)
        if phone_match:
            contact_info['phone'] = phone_match.group()

        # Name (first meaningful line)
        lines = text.strip().split('\n')
        for line in lines[:5]:
            line = line.strip()
            if line and re.match(r'^[A-Za-z\s\.]+$', line) and len(line.split()) >= 2:
                contact_info['name'] = line
                break

        return contact_info

class ATSScorer:
    def calculate_ats_score(self, resume_text, resume_skills, resume_experience, job_data):
        """Calculate ATS score using TF-IDF and similarity matching"""
        try:
            # Skill matching score
            job_skills = job_data.get('skills', [])
            if job_skills:
                matched_skills = set(resume_skills) & set(job_skills)
                skill_score = (len(matched_skills) / len(job_skills)) * 100
            else:
                skill_score = 50

            # Experience matching
            required_exp = job_data.get('experience_required', 0)
            if required_exp == 0:
                exp_score = 100
            elif resume_experience >= required_exp:
                exp_score = 100
            else:
                exp_score = max(30, (resume_experience / required_exp) * 80)

            # Semantic similarity (simplified TF-IDF)
            job_text = job_data.get('description', '')
            semantic_score = self.calculate_text_similarity(resume_text, job_text)

            # Weighted final score
            final_score = (skill_score * 0.4 + exp_score * 0.2 + semantic_score * 0.4)

            matched_skills = list(set(resume_skills) & set(job_skills))
            missing_skills = list(set(job_skills) - set(resume_skills))

            return {
                'ats_score': round(final_score, 2),
                'breakdown': {
                    'skill_match': round(skill_score, 2),
                    'experience_match': round(exp_score, 2),
                    'semantic_similarity': round(semantic_score, 2)
                },
                'matched_skills': matched_skills,
                'missing_skills': missing_skills,
                'recommendation': self.generate_recommendation(final_score)
            }
        except Exception as e:
            return {'error': f'ATS calculation failed: {str(e)}'}

    def calculate_text_similarity(self, text1, text2):
        """Simple text similarity calculation"""
        words1 = set(text1.lower().split())
        words2 = set(text2.lower().split())

        intersection = len(words1 & words2)
        union = len(words1 | words2)

        if union == 0:
            return 0

        return (intersection / union) * 100

    def generate_recommendation(self, score):
        """Generate recommendation based on score"""
        if score >= 85:
            return "Excellent match! Your profile strongly aligns with job requirements."
        elif score >= 75:
            return "Good match! Consider highlighting relevant experience more prominently."
        elif score >= 65:
            return "Moderate match. Focus on acquiring missing skills."
        else:
            return "Fair match. Significant improvements needed in skills and experience."

class EmailService:
    def send_ats_email(self, email, name, job_title, company, ats_data):
        """Send ATS score email (demo mode - just log)"""
        logger.info(f"📧 ATS EMAIL SENT (Demo Mode)")
        logger.info(f"To: {email}")
        logger.info(f"Subject: Your ATS Score for {job_title} at {company}")
        logger.info(f"ATS Score: {ats_data['ats_score']}%")
        logger.info(f"Recommendation: {ats_data['recommendation']}")

        return {
            'success': True,
            'message': 'ATS score email sent successfully (Demo Mode)',
            'email_sent_to': email
        }

# Initialize services
resume_parser = ResumeParser()
ats_scorer = ATSScorer()
email_service = EmailService()

# Demo jobs data
demo_jobs = [
    {
        "id": 1,
        "title": "Senior Software Engineer",
        "company": "TechCorp",
        "description": "Looking for experienced Java developer with Spring Boot, microservices, AWS experience",
        "skills": ["Java", "Spring Boot", "AWS", "Docker", "MySQL"],
        "experience_required": 5
    },
    {
        "id": 2,
        "title": "Frontend Developer",
        "company": "WebCo",
        "description": "React.js developer needed with modern JavaScript, TypeScript, CSS experience",
        "skills": ["React.js", "JavaScript", "TypeScript", "CSS", "HTML"],
        "experience_required": 3
    }
]

@app.route('/health', methods=['GET'])
def health():
    return jsonify({
        'status': 'healthy',
        'service': 'Vishleshak AI ML Service v2.0',
        'features': ['Resume Parsing', 'ATS Scoring', 'Email Notifications']
    })

@app.route('/api/upload-resume', methods=['POST'])
def upload_resume():
    try:
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': 'No file provided'}), 400

        file = request.files['file']
        if file.filename == '':
            return jsonify({'success': False, 'error': 'No file selected'}), 400

        # Parse resume
        parsed_data = resume_parser.parse_resume(file.read(), file.filename)

        if 'error' in parsed_data:
            return jsonify({'success': False, 'error': parsed_data['error']}), 500

        return jsonify({
            'success': True,
            'message': 'Resume uploaded and parsed successfully',
            'data': parsed_data
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/calculate-ats-score', methods=['POST'])
def calculate_ats_score():
    try:
        data = request.get_json()
        job_id = data.get('job_id')

        # Find job
        job_data = next((job for job in demo_jobs if job['id'] == job_id), None)
        if not job_data:
            return jsonify({'success': False, 'error': 'Job not found'}), 404

        # Calculate ATS score
        ats_result = ats_scorer.calculate_ats_score(
            data.get('resume_text', ''),
            data.get('resume_skills', []),
            data.get('resume_experience', 0),
            job_data
        )

        return jsonify({
            'success': True,
            'message': 'ATS score calculated successfully',
            'data': ats_result
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

@app.route('/api/process-resume-for-job', methods=['POST'])
def process_resume_for_job():
    """Complete workflow: parse resume, calculate ATS, send email"""
    try:
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': 'No file provided'}), 400

        file = request.files['file']
        job_id = int(request.form.get('job_id'))
        candidate_email = request.form.get('candidate_email')

        # Find job
        job_data = next((job for job in demo_jobs if job['id'] == job_id), None)
        if not job_data:
            return jsonify({'success': False, 'error': 'Job not found'}), 404

        # Parse resume
        parsed_data = resume_parser.parse_resume(file.read(), file.filename)
        if 'error' in parsed_data:
            return jsonify({'success': False, 'error': parsed_data['error']}), 500

        # Calculate ATS score
        ats_result = ats_scorer.calculate_ats_score(
            parsed_data['extracted_text'],
            parsed_data['skills'],
            parsed_data['experience_years'],
            job_data
        )

        # Send email
        candidate_name = parsed_data['contact_info'].get('name', 'Candidate')
        email_result = email_service.send_ats_email(
            candidate_email, candidate_name, job_data['title'], job_data['company'], ats_result
        )

        return jsonify({
            'success': True,
            'message': 'Resume processed and ATS score sent via email',
            'data': {
                'resume_id': parsed_data['resume_id'],
                'candidate_name': candidate_name,
                'job_title': job_data['title'],
                'ats_score': ats_result['ats_score'],
                'email_sent': email_result['success']
            }
        })

    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

if __name__ == '__main__':
    print("Starting Vishleshak AI ML Service...")
    print("Features: Resume Parsing, ATS Scoring, Email Notifications")
    app.run(host='0.0.0.0', port=5000, debug=True)
