import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Skill {
  name: string;
  level: number;
  category: string;
}

interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  liveUrl?: string;
  gradient: string;
}

interface Education {
  degree: string;
  institution: string;
  year: string;
  description: string;
  icon: string;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'Creative Developer Portfolio';
  
  personalInfo = {
    name: 'Abhishek Yadav',
    tagline: 'AI/ML and Data Science',
    bio: 'Data Science passionate about data analysis,machine learning,and solving real-world problems .',
    email: 'abhisheksunstone024@gmail.com',
    location: 'Pune, India',
    availableForWork: false
  };

  socialLinks = [
    { name: 'GitHub', url: 'https://github.com/HelloSanmit', icon: '💻' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sanmit-gandhi-33702435a/', icon: '💼' }
  ];

  skills: Skill[] = [
    { name: 'Python', level: 55, category: 'AI models' },
    { name: 'SQL', level: 45, category: 'Data ' },
    { name: 'Microsoft Excel', level: 64, category: 'Data entry' },
    { name: 'Pandas', level: 40, category: 'Data cleaning' },
    { name: 'NumPy', level: 22, category: 'Numerical' },
    { name: 'PowerBI', level: 85, category: 'Design' },
    // { name: 'Git & GitHub', level: 90,  },
  ];

  projects: Project[] = [
    {
      title: 'Chat-app',
      description: 'Modern e-commerce solution with real-time inventory, payment integration, and admin dashboard.',
      technologies: ['SQL', 'Pandas', 'NumPy',],
      githubUrl: 'https://github.com/',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    {
      title: 'Task Management App',
      description: 'Collaborative task manager with drag-and-drop interface, real-time updates, and team collaboration features.',
      technologies: ['React', 'Firebase', 'Tailwind CSS', 'Redux'],
      githubUrl: 'https://github.com/',
      gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'
    }
  ];

  education: Education[] = [
    {
      degree: 'Bachelor of Computer Application',
      institution: 'Ajeenkya DY Patil University',
      year: '2024 - 2027',
      description: 'Focused on web development, data structures, algorithms, and software engineering principles.',
      icon: '🎓'
    }
  ];

  getSkillsByCategory(category: string): Skill[] {
    return this.skills.filter(skill => skill.category === category);
  }

  get skillCategories(): string[] {
    return [...new Set(this.skills.map(skill => skill.category))];
  }

  downloadResume() {
    // In a real app, this would download an actual PDF resume
    alert('Resume download would start here! Add your resume PDF to the assets folder.');
  }

  scrollToSection(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}